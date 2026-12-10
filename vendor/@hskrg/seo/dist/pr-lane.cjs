"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key2, value) => key2 in obj ? __defProp(obj, key2, { enumerable: true, configurable: true, writable: true, value }) : obj[key2] = value;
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
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/pr-lane-entry.ts
var pr_lane_entry_exports = {};
__export(pr_lane_entry_exports, {
  SEO_BOT_BRANCH_PREFIX: () => SEO_BOT_BRANCH_PREFIX,
  SEO_CHANGE_STATES: () => SEO_CHANGE_STATES,
  SEO_PR_GITHUB_TOKEN_ENV: () => SEO_PR_GITHUB_TOKEN_ENV,
  SEO_PR_LANE_CHECKS: () => SEO_PR_LANE_CHECKS,
  SEO_PR_LANE_MIGRATION_FILE: () => SEO_PR_LANE_MIGRATION_FILE,
  SEO_PR_LANE_STATES: () => SEO_PR_LANE_STATES,
  SEO_PR_LANE_TARGET: () => SEO_PR_LANE_TARGET,
  SEO_PR_LANE_TRANSITIONS: () => SEO_PR_LANE_TRANSITIONS,
  SEO_PR_QA_PROMPT_VERSION: () => SEO_PR_QA_PROMPT_VERSION,
  SEO_PR_VERIFY_SCHEDULE_MS: () => SEO_PR_VERIFY_SCHEDULE_MS,
  SeoGithubStopError: () => SeoGithubStopError,
  advanceSeoChangePr: () => advanceSeoChangePr,
  autoMergeSeoBotPr: () => autoMergeSeoBotPr,
  isSeoChangeState: () => isSeoChangeState,
  isSeoGithubStopError: () => isSeoGithubStopError,
  openSeoChangePr: () => openSeoChangePr,
  parseSeoPrQaAnswer: () => parseSeoPrQaAnswer,
  planSeoPrEdit: () => planSeoPrEdit,
  runSeoPrLanePreflight: () => runSeoPrLanePreflight,
  runSeoPrLaneTick: () => runSeoPrLaneTick,
  seoBotPrIsOwnAndExact: () => seoBotPrIsOwnAndExact,
  seoCanonJson: () => seoCanonJson,
  seoChangesPrLaneMigrationSql: () => seoChangesPrLaneMigrationSql,
  seoEditAppliesCheck: () => seoEditAppliesCheck,
  seoGeminiPrQa: () => seoGeminiPrQa,
  seoGithubClientFromEnv: () => seoGithubClientFromEnv,
  seoGithubMergerFromEnv: () => seoGithubMergerFromEnv,
  seoGithubRestClient: () => seoGithubRestClient,
  seoGithubRestMerger: () => seoGithubRestMerger,
  seoLiteralRedirects: () => seoLiteralRedirects,
  seoLiveHead: () => seoLiveHead,
  seoPrBody: () => seoPrBody,
  seoPrBodyMarker: () => seoPrBodyMarker,
  seoPrBranch: () => seoPrBranch,
  seoPrEditMapProblems: () => seoPrEditMapProblems,
  seoPrField: () => seoPrField,
  seoPrLaneMayMove: () => seoPrLaneMayMove,
  seoPrLaneMayOpen: () => seoPrLaneMayOpen,
  seoPrLaneRegistry: () => seoPrLaneRegistry,
  seoPrNumberOfUrl: () => seoPrNumberOfUrl,
  seoPrPath: () => seoPrPath,
  seoPrQaMarker: () => seoPrQaMarker,
  seoPrQaPrompt: () => seoPrQaPrompt,
  seoRedirectValidCheck: () => seoRedirectValidCheck,
  seoRevertPrBodyMarker: () => seoRevertPrBodyMarker,
  seoUrlKey: () => seoUrlKey,
  verifySeoChangeLive: () => verifySeoChangeLive
});
module.exports = __toCommonJS(pr_lane_entry_exports);

// src/change-state.ts
var SEO_CHANGE_STATES = [
  "proposed",
  "approved",
  "applying",
  "applied",
  "verified",
  "undone",
  "stale",
  "failed",
  "preflight_failed",
  "dismissed",
  "pr_open",
  "merged",
  "deployed"
];
var SEO_PR_LANE_STATES = ["pr_open", "merged", "deployed"];
var isSeoChangeState = (s) => typeof s === "string" && SEO_CHANGE_STATES.includes(s);
var SEO_PR_LANE_TRANSITIONS = {
  approved: ["pr_open", "preflight_failed", "stale"],
  pr_open: ["merged", "failed"],
  merged: ["deployed"],
  deployed: ["verified", "failed"],
  // A failed change whose revert PR merged (the lane's own revert, auto-merged under the same guards).
  failed: ["undone"]
};
function seoPrLaneMayMove(from, to) {
  return (SEO_PR_LANE_TRANSITIONS[from] || []).includes(to);
}
var SEO_PR_LANE_MIGRATION_FILE = "web/migrations/plat-1075-seo-changes-pr-lane.sql";
function seoChangesPrLaneMigrationSql(table = "seo_changes") {
  if (!/^[a-z_][a-z0-9_]*$/.test(table)) throw new Error(`seoChangesPrLaneMigrationSql: bad table name ${table}`);
  const states = SEO_CHANGE_STATES.map((s) => `'${s}'`).join(", ");
  return [
    `-- PLAT-1075 (SEO PR9, plan on PLAT-1062): the PR lane states and columns on ${table}.`,
    `-- Generated by @hskrg/seo seoChangesPrLaneMigrationSql(); idempotent and additive. Not run by the app.`,
    `-- States: approved -> pr_open -> merged -> deployed -> verified (or failed with a revert PR and one card).`,
    `begin;`,
    `alter table ${table} drop constraint if exists ${table}_state_check;`,
    `alter table ${table} add constraint ${table}_state_check check (state in (${states}));`,
    `alter table ${table} add column if not exists pr_url text;`,
    `alter table ${table} add column if not exists pr_number integer;`,
    `alter table ${table} add column if not exists pr_branch text;`,
    `alter table ${table} add column if not exists pr_head_sha text;`,
    `alter table ${table} add column if not exists pr_base_sha text;`,
    `alter table ${table} add column if not exists pr_preflight_record jsonb;`,
    `alter table ${table} add column if not exists merge_sha text;`,
    `alter table ${table} add column if not exists merged_at timestamptz;`,
    `alter table ${table} add column if not exists deployed_at timestamptz;`,
    `alter table ${table} add column if not exists verify_attempts jsonb not null default '[]'::jsonb;`,
    `alter table ${table} add column if not exists revert_pr_url text;`,
    `commit;`,
    ``
  ].join("\n");
}

// src/pr-lane-edit.ts
var text = (s) => String(s != null ? s : "");
var fail = (reason, extra = {}) => __spreadValues({ ok: false, reason }, extra);
function seoPrPath(url, origin) {
  try {
    const u = new URL(url, origin);
    const p = u.pathname.replace(/\/+$/, "");
    return p || "/";
  } catch (e) {
    return null;
  }
}
function hostOf(url) {
  try {
    return new URL(url).host.toLowerCase().replace(/^www\./, "");
  } catch (e) {
    return "";
  }
}
function seoPrField(change) {
  if (change.kind === "canonical") return "canonical";
  if (change.kind !== "meta") return null;
  if (/^(title|meta_title|seo_title)$/i.test(change.field)) return "title";
  if (/description/i.test(change.field)) return "meta_description";
  return null;
}
var DEFAULT_PROPS = { title: "title", meta_description: "description", canonical: "alternates.canonical" };
var DEFAULT_POST_FIELDS = { title: "metaTitle", meta_description: "metaDescription", canonical: "canonical", schema: "schema" };
function untemplate(rendered, template) {
  if (!template) return rendered;
  const at = template.indexOf("%s");
  if (at < 0) return null;
  const pre = template.slice(0, at);
  const post = template.slice(at + 2);
  if (!rendered.startsWith(pre) || !rendered.endsWith(post) || rendered.length < pre.length + post.length) return null;
  return rendered.slice(pre.length, rendered.length - post.length);
}
function skipNonCode(src, i) {
  const c = src[i];
  if (c === "/" && src[i + 1] === "/") {
    const nl = src.indexOf("\n", i);
    return nl < 0 ? src.length : nl;
  }
  if (c === "/" && src[i + 1] === "*") {
    const end = src.indexOf("*/", i + 2);
    return end < 0 ? src.length : end + 2;
  }
  if (c === '"' || c === "'") {
    let j = i + 1;
    while (j < src.length && src[j] !== c) {
      if (src[j] === "\\") j++;
      else if (src[j] === "\n") return j;
      j++;
    }
    return j + 1;
  }
  if (c === "`") {
    let j = i + 1;
    while (j < src.length && src[j] !== "`") {
      if (src[j] === "\\") j += 2;
      else if (src[j] === "$" && src[j + 1] === "{") j = matchClose(src, j + 1) + 1;
      else j++;
    }
    return j + 1;
  }
  return i;
}
function matchClose(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; ) {
    const skip = skipNonCode(src, i);
    if (skip !== i) {
      i = skip;
      continue;
    }
    const c = src[i];
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}
function findProp(src, open, close, key2) {
  const out = [];
  let depth = 0;
  let expectKey = true;
  for (let i = open + 1; i < close; ) {
    const skip = skipNonCode(src, i);
    if (skip !== i) {
      if (depth === 0 && expectKey && (src[i] === '"' || src[i] === "'")) {
        const k = src.slice(i + 1, skip - 1);
        const m = /^\s*:\s*/.exec(src.slice(skip, close));
        if (m && k === key2) out.push(valueRange(src, skip + m[0].length, close));
        expectKey = false;
      }
      i = skip;
      continue;
    }
    const c = src[i];
    if (c === "{" || c === "[" || c === "(") {
      depth++;
      expectKey = false;
    } else if (c === "}" || c === "]" || c === ")") depth--;
    else if (c === "," && depth === 0) expectKey = true;
    else if (depth === 0 && expectKey && /[A-Za-z_$]/.test(c)) {
      const m = /^([A-Za-z_$][\w$]*)\s*:\s*/.exec(src.slice(i, close));
      if (m && m[1] === key2) out.push(valueRange(src, i + m[0].length, close));
      expectKey = false;
      i += m ? m[1].length : 1;
      continue;
    } else if (!/\s/.test(c)) expectKey = false;
    i++;
  }
  return out;
}
function valueRange(src, start, close) {
  let depth = 0;
  let i = start;
  while (i < close) {
    const skip = skipNonCode(src, i);
    if (skip !== i) {
      i = skip;
      continue;
    }
    const c = src[i];
    if (c === "{" || c === "[" || c === "(") depth++;
    else if (c === "}" || c === "]" || c === ")") depth--;
    else if (c === "," && depth === 0) break;
    i++;
  }
  let end = i;
  while (end > start && /\s/.test(src[end - 1])) end--;
  return { start, end };
}
function decodeStringLiteral(lit) {
  const q = lit[0];
  if (!lit || q !== '"' && q !== "'" && q !== "`" || lit[lit.length - 1] !== q || lit.length < 2) return null;
  const body = lit.slice(1, -1);
  if (q === "`" && /\$\{/.test(body)) return null;
  let out = "";
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (c !== "\\") {
      if (c === q) return null;
      out += c;
      continue;
    }
    const n = body[++i];
    if (n === "n") out += "\n";
    else if (n === "t") out += "	";
    else if (n === "r") out += "\r";
    else if (n === "u") {
      if (body[i + 1] === "{") {
        const end = body.indexOf("}", i);
        out += String.fromCodePoint(parseInt(body.slice(i + 2, end), 16));
        i = end;
      } else {
        out += String.fromCharCode(parseInt(body.slice(i + 1, i + 5), 16));
        i += 4;
      }
    } else if (n === "\n") {
    } else out += n;
  }
  return out;
}
function encodeStringLiteral(value, like) {
  const q = like[0] === '"' || like[0] === "`" ? like[0] : "'";
  const esc = value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  if (q === "`") return "`" + esc.replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`";
  return q + esc.split(q).join("\\" + q) + q;
}
function metadataObject(src, exportName) {
  const re = new RegExp(`export\\s+const\\s+${exportName.replace(/[^\w$]/g, "")}\\b[^=]*=\\s*`, "g");
  const m = re.exec(src);
  if (!m) return null;
  let i = m.index + m[0].length;
  if (src[i] !== "{") {
    const call = /^[\w$.]+\s*(?:<[^>]*>)?\s*\(\s*/.exec(src.slice(i));
    if (!call) return null;
    i += call[0].length;
    if (src[i] !== "{") return null;
  }
  const end = matchClose(src, i);
  return end < 0 ? null : { start: i, end };
}
function generateMetadataObject(src, fnName, call) {
  const fn = new RegExp(`export\\s+(?:async\\s+)?function\\s+${fnName.replace(/[^\w$]/g, "")}\\s*\\(`).exec(src);
  if (!fn) return `no \`export async function ${fnName}\``;
  const paramsOpen = fn.index + fn[0].length - 1;
  const paramsClose = matchClose(src, paramsOpen);
  if (paramsClose < 0) return `${fnName} parameters are not closed`;
  let bodyOpen = -1;
  for (let i = paramsClose + 1; i < src.length; ) {
    const skip = skipNonCode(src, i);
    if (skip !== i) {
      i = skip;
      continue;
    }
    if (src[i] === "{") {
      bodyOpen = i;
      break;
    }
    i++;
  }
  if (bodyOpen < 0) return `${fnName} has no body`;
  const bodyClose = matchClose(src, bodyOpen);
  if (bodyClose < 0) return `${fnName} body is not closed`;
  const name = call.replace(/[^\w$.]/g, "");
  const callRe = new RegExp(`(?<![\\w$.])${name.replace(/\./g, "\\.")}\\s*\\(`, "g");
  const hits = [];
  for (let m = callRe.exec(src); m; m = callRe.exec(src)) {
    if (m.index > bodyOpen && m.index < bodyClose && skipNonCode(src, m.index) === m.index) hits.push(m.index + m[0].length - 1);
  }
  if (!hits.length) return `${fnName} does not call ${name}(...)`;
  if (hits.length > 1) return `${fnName} calls ${name}(...) ${hits.length} times`;
  const argsOpen = hits[0];
  const argsClose = matchClose(src, argsOpen);
  if (argsClose < 0) return `${name}( is not closed`;
  for (let i = argsOpen + 1; i < argsClose; ) {
    const skip = skipNonCode(src, i);
    if (skip !== i) {
      i = skip;
      continue;
    }
    if (src[i] === "{") {
      const end = matchClose(src, i);
      return end < 0 ? `${name} argument object is not closed` : { start: i, end };
    }
    if (src[i] === "(" || src[i] === "[") {
      const end = matchClose(src, i);
      i = end < 0 ? argsClose : end + 1;
      continue;
    }
    i++;
  }
  return `${name}(...) has no object literal argument`;
}
function propLiteral(src, obj, path) {
  const keys = path.split(".");
  let cur = obj;
  for (let k = 0; k < keys.length; k++) {
    const hits = findProp(src, cur.start, cur.end, keys[k]);
    if (!hits.length) return `no ${keys.slice(0, k + 1).join(".")} property in the metadata`;
    if (hits.length > 1) return `${keys.slice(0, k + 1).join(".")} is set more than once in the metadata`;
    const r = hits[0];
    if (k < keys.length - 1) {
      if (src[r.start] !== "{") return `${keys.slice(0, k + 1).join(".")} is not an object literal`;
      const end = matchClose(src, r.start);
      if (end < 0) return `${keys.slice(0, k + 1).join(".")} is not closed`;
      cur = { start: r.start, end };
      continue;
    }
    const value = decodeStringLiteral(src.slice(r.start, r.end));
    if (value === null) return `${path} is not a plain string literal (${src.slice(r.start, Math.min(r.end, r.start + 40))})`;
    return { range: r, value };
  }
  return `no ${path} property`;
}
var splice = (src, r, s) => src.slice(0, r.start) + s + src.slice(r.end);
function seoCanonJson(v) {
  if (Array.isArray(v)) return `[${v.map(seoCanonJson).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${seoCanonJson(v[k])}`).join(",")}}`;
  return JSON.stringify(v);
}
function fromTo(change, o) {
  return o.revert ? { from: text(change.after), to: text(change.before) } : { from: text(change.before), to: text(change.after) };
}
async function editMetadata(change, t, field, read, o) {
  var _a, _b;
  const src = await read(t.file);
  if (src === null) return fail(`${t.file} is not in the repo at the base.`);
  let obj;
  if (t.generateMetadata) {
    const g = generateMetadataObject(src, t.generateMetadata.fnName || "generateMetadata", t.generateMetadata.call);
    if (typeof g === "string") return fail(`${t.file}: ${g}.`);
    obj = g;
  } else {
    obj = metadataObject(src, t.exportName || "metadata");
    if (!obj) return fail(`${t.file} has no \`export const ${t.exportName || "metadata"}\` object.`);
  }
  const path = ((_a = t.props) == null ? void 0 : _a[field]) || (t.generateMetadata ? field === "canonical" ? "" : DEFAULT_PROPS[field] : DEFAULT_PROPS[field]);
  if (!path) return fail(`${t.file}: the edit map names no ${field} property for ${(_b = t.generateMetadata) == null ? void 0 : _b.call}(...).`);
  const hit = propLiteral(src, obj, path);
  if (typeof hit === "string") return fail(`${t.file}: ${hit}.`);
  let { from, to } = fromTo(change, o);
  if (field === "title") {
    const f = untemplate(from, t.titleTemplate);
    const tt = untemplate(to, t.titleTemplate);
    if (f === null || tt === null) return fail(`The title does not fit the site's title template "${t.titleTemplate}".`);
    from = f;
    to = tt;
  }
  if (hit.value !== from) return fail(`${t.file}: ${path} is "${hit.value}" at the base, not the "${from}" the change was planned on.`);
  if (from === to) return fail("The change writes the value already there.");
  const after = splice(src, hit.range, encodeStringLiteral(to, src.slice(hit.range.start, hit.range.end)));
  return { ok: true, edits: [{ path: t.file, before: src, after }], summary: `${t.file}: ${path} "${from}" -> "${to}"` };
}
function jsonArrayItems(src, open, close) {
  const items = [];
  let i = open + 1;
  while (i < close) {
    while (i < close && /[\s,]/.test(src[i])) i++;
    if (i >= close) break;
    const r = valueRange(src, i, close);
    items.push(r);
    i = r.end + 1;
  }
  return items;
}
async function editPostsJson(change, pj, slug, fieldKey, read, o) {
  var _a, _b, _c;
  const src = await read(pj.file);
  if (src === null) return fail(`${pj.file} is not in the repo at the base.`);
  let parsed;
  try {
    parsed = JSON.parse(src);
  } catch (e) {
    return fail(`${pj.file} is not valid JSON at the base.`);
  }
  const listKey = (_a = pj.listKey) != null ? _a : "posts";
  const slugKey = (_b = pj.slugKey) != null ? _b : "slug";
  const field = ((_c = pj.fields) == null ? void 0 : _c[fieldKey]) || DEFAULT_POST_FIELDS[fieldKey];
  const list = listKey ? parsed == null ? void 0 : parsed[listKey] : parsed;
  if (!Array.isArray(list)) return fail(`${pj.file} has no ${listKey || "top-level"} array.`);
  const idx = list.findIndex((p) => p && typeof p === "object" && p[slugKey] === slug);
  if (idx < 0) return fail(`${pj.file} has no post with ${slugKey} "${slug}".`);
  if (list.filter((p) => p && typeof p === "object" && p[slugKey] === slug).length > 1) return fail(`${pj.file} has more than one post with ${slugKey} "${slug}".`);
  const post = list[idx];
  let { from, to } = fromTo(change, o);
  if (fieldKey === "title") {
    const f = untemplate(from, pj.titleTemplate);
    const tt = untemplate(to, pj.titleTemplate);
    if (f === null || tt === null) return fail(`The title does not fit the site's title template "${pj.titleTemplate}".`);
    from = f;
    to = tt;
  }
  const has = Object.prototype.hasOwnProperty.call(post, field);
  const cur = has ? post[field] : void 0;
  let curText;
  let toValue = to;
  if (fieldKey === "schema") {
    try {
      toValue = JSON.parse(to);
    } catch (e) {
      return fail("The schema is not valid JSON.");
    }
    curText = has ? seoCanonJson(cur) : "";
    let fromNorm = "";
    try {
      fromNorm = from.trim() ? seoCanonJson(JSON.parse(from)) : "";
    } catch (e) {
      return fail("The schema the change was planned on is not valid JSON.");
    }
    if (curText !== fromNorm) return fail(`${pj.file}: ${slug}.${field} at the base is not the schema the change was planned on.`);
  } else {
    if (has && typeof cur !== "string") return fail(`${pj.file}: ${slug}.${field} is not a string.`);
    curText = has ? cur : "";
    if (curText !== from) return fail(`${pj.file}: ${slug}.${field} is "${curText}" at the base, not the "${from}" the change was planned on.`);
    if (from === to) return fail("The change writes the value already there.");
  }
  let listOpen = 0;
  let listClose = src.length - 1;
  if (listKey) {
    const top = src.indexOf("{");
    const hits = findProp(src, top, matchClose(src, top), listKey);
    if (hits.length !== 1) return fail(`${pj.file}: ${listKey} not found once.`);
    listOpen = hits[0].start;
    listClose = matchClose(src, listOpen);
  } else {
    listOpen = src.indexOf("[");
    listClose = matchClose(src, listOpen);
  }
  const item = jsonArrayItems(src, listOpen, listClose)[idx];
  if (!item || src[item.start] !== "{") return fail(`${pj.file}: post ${idx} not found in the text.`);
  const itemClose = matchClose(src, item.start);
  const lineIndent = (at) => {
    const ls = src.lastIndexOf("\n", at) + 1;
    return /^[ \t]*/.exec(src.slice(ls))[0];
  };
  const json = (v, indent) => JSON.stringify(v, null, 2).replace(/\n/g, `
${indent}`);
  let after;
  if (has) {
    const hits = findProp(src, item.start, itemClose, field);
    if (hits.length !== 1) return fail(`${pj.file}: ${slug}.${field} not found once in the text.`);
    after = splice(src, hits[0], fieldKey === "schema" ? json(toValue, lineIndent(hits[0].start)) : JSON.stringify(toValue));
  } else {
    const firstProp = /\S/.exec(src.slice(item.start + 1));
    const at = item.start + 1 + (firstProp ? firstProp.index : 0);
    const indent = lineIndent(at);
    const nl = src.slice(item.start + 1, at).includes("\n");
    const encoded = fieldKey === "schema" ? json(toValue, indent) : JSON.stringify(toValue);
    after = src.slice(0, item.start + 1) + (nl ? `
${indent}` : "") + `${JSON.stringify(field)}: ${encoded},` + (nl ? "" : " ") + src.slice(nl ? item.start + 1 : at);
  }
  try {
    const expected = JSON.parse(src);
    const expList = listKey ? expected[listKey] : expected;
    expList[idx][field] = toValue;
    if (seoCanonJson(JSON.parse(after)) !== seoCanonJson(expected)) return fail(`${pj.file}: the edit changed more than ${slug}.${field}.`);
  } catch (e) {
    return fail(`${pj.file}: the edit left invalid JSON.`);
  }
  return { ok: true, edits: [{ path: pj.file, before: src, after }], summary: `${pj.file}: ${slug}.${field} updated` };
}
async function editJsonLd(change, t, read, o) {
  const src = await read(t.file);
  if (src === null) return fail(`${t.file} is not in the repo at the base.`);
  const { from, to } = fromTo(change, o);
  let cur, want, next;
  try {
    cur = JSON.parse(src);
    want = JSON.parse(from);
    next = JSON.parse(to);
  } catch (e) {
    return fail(`${t.file} or the schema is not valid JSON.`);
  }
  if (seoCanonJson(cur) !== seoCanonJson(want)) return fail(`${t.file} at the base is not the schema the change was planned on.`);
  if (seoCanonJson(cur) === seoCanonJson(next)) return fail("The change writes the schema already there.");
  return { ok: true, edits: [{ path: t.file, before: src, after: `${JSON.stringify(next, null, 2)}
` }], summary: `${t.file}: JSON-LD replaced` };
}
var REDIRECT_PATH = /^\/[A-Za-z0-9._~!$&'*+,;=@%/-]*$/;
function seoLiteralRedirects(src) {
  const out = [];
  for (let i = src.indexOf("{"); i >= 0 && i < src.length; i = src.indexOf("{", i + 1)) {
    const end = matchClose(src, i);
    if (end < 0) break;
    const s = findProp(src, i, end, "source");
    const d2 = findProp(src, i, end, "destination");
    if (s.length === 1 && d2.length === 1) {
      const source = decodeStringLiteral(src.slice(s[0].start, s[0].end));
      const destination = decodeStringLiteral(src.slice(d2[0].start, d2[0].end));
      if (source !== null && destination !== null) out.push({ source, destination });
    }
  }
  return out;
}
function redirectLine(source, destination, host) {
  const q = (s) => encodeStringLiteral(s, "'");
  return `{ source: ${q(source)},${host ? ` has: [{ type: 'host', value: ${q(host)} }],` : ""} destination: ${q(destination)}, statusCode: 301 },`;
}
async function editRedirect(change, map, read, o) {
  const t = map.redirects;
  if (!t) return fail(`The ${map.siteId} edit map has no redirects file.`);
  const source = seoPrPath(change.url, map.origin);
  const rawTarget = text(change.after).trim();
  let destination;
  try {
    const u = new URL(rawTarget, map.origin);
    destination = hostOf(u.toString()) === hostOf(map.origin) ? `${u.pathname}${u.search}` : u.toString();
  } catch (e) {
    return fail(`The redirect target "${rawTarget}" is not a URL.`);
  }
  if (!source || !REDIRECT_PATH.test(source) || /[:()*]/.test(source)) return fail(`The redirect source "${source}" is not a plain path.`);
  const src = await read(t.file);
  if (src === null) return fail(`${t.file} is not in the repo at the base.`);
  if (t.type === "redirects-json") {
    let list;
    try {
      list = JSON.parse(src);
    } catch (e) {
      return fail(`${t.file} is not valid JSON at the base.`);
    }
    if (!Array.isArray(list)) return fail(`${t.file} is not a JSON array.`);
    const existing2 = list.map((r) => ({ source: text(r.source), destination: text(r.destination) }));
    const mine = (r) => r.source === source && r.destination === destination;
    if (o.revert) {
      if (list.filter(mine).length !== 1) return fail(`${t.file} does not hold the redirect ${source} -> ${destination} once.`, { existingRedirects: existing2 });
      return { ok: true, edits: [{ path: t.file, before: src, after: `${JSON.stringify(list.filter((r) => !mine(r)), null, 2)}
` }], summary: `${t.file}: redirect ${source} removed`, existingRedirects: existing2 };
    }
    if (existing2.some((r) => r.source === source)) return fail(`${t.file} already redirects ${source}.`, { existingRedirects: existing2 });
    const next2 = [{ source, destination, statusCode: 301 }, ...list];
    return { ok: true, edits: [{ path: t.file, before: src, after: `${JSON.stringify(next2, null, 2)}
` }], summary: `${t.file}: 301 ${source} -> ${destination}`, existingRedirects: existing2 };
  }
  if (t.type === "vercel-json-redirects") {
    let cfg;
    try {
      cfg = JSON.parse(src);
    } catch (e) {
      return fail(`${t.file} is not valid JSON at the base.`);
    }
    if (!cfg || !Array.isArray(cfg.redirects)) return fail(`${t.file} has no redirects array.`);
    const list = cfg.redirects;
    const existing2 = list.map((r) => ({ source: text(r.source), destination: text(r.destination) }));
    const line2 = JSON.stringify({ source, destination, statusCode: 301 }).replace(/","/g, '", "').replace(/":/g, '": ').replace(/^\{/, "{ ").replace(/\}$/, " }") + ",";
    const keyAt = /"redirects"\s*:\s*\[/.exec(src);
    if (!keyAt) return fail(`${t.file}: the redirects array was not found in the text.`);
    const open2 = keyAt.index + keyAt[0].length - 1;
    if (o.revert) {
      const at = src.indexOf(line2, open2);
      if (at < 0 || src.indexOf(line2, at + 1) >= 0) return fail(`${t.file} does not hold the bot's redirect line for ${source} once.`, { existingRedirects: existing2 });
      const ls = src.lastIndexOf("\n", at);
      const after3 = src.slice(0, ls) + src.slice(at + line2.length);
      try {
        JSON.parse(after3);
      } catch (e) {
        return fail(`${t.file}: removing the redirect left invalid JSON.`, { existingRedirects: existing2 });
      }
      return { ok: true, edits: [{ path: t.file, before: src, after: after3 }], summary: `${t.file}: redirect ${source} removed`, existingRedirects: existing2 };
    }
    if (existing2.some((r) => r.source === source || r.source === `${source}/`)) return fail(`${t.file} already redirects ${source}.`, { existingRedirects: existing2 });
    const next2 = /\n([ \t]*)\S/.exec(src.slice(open2 + 1));
    const indent2 = next2 ? next2[1] : "    ";
    const after2 = `${src.slice(0, open2 + 1)}
${indent2}${line2}${src.slice(open2 + 1)}`;
    try {
      const parsed = JSON.parse(after2);
      if (seoCanonJson(parsed.redirects.slice(1)) !== seoCanonJson(list) || seoCanonJson(parsed.redirects[0]) !== seoCanonJson({ source, destination, statusCode: 301 })) return fail(`${t.file}: the edit changed more than one redirect.`);
    } catch (e) {
      return fail(`${t.file}: the edit left invalid JSON.`);
    }
    return { ok: true, edits: [{ path: t.file, before: src, after: after2 }], summary: `${t.file}: 301 ${source} -> ${destination}`, existingRedirects: existing2 };
  }
  const fn = /\b(?:async\s+)?redirects\s*(?:\(\s*\)|:\s*async\s*\(\s*\)\s*=>)\s*\{/.exec(src);
  if (!fn) return fail(`${t.file} has no redirects() function.`);
  const body = fn.index + fn[0].length - 1;
  const bodyEnd = matchClose(src, body);
  const ret = /\breturn\s*\[/.exec(src.slice(body, bodyEnd));
  if (!ret) return fail(`${t.file}: redirects() does not return an array literal.`);
  const open = body + ret.index + ret[0].length - 1;
  const close = matchClose(src, open);
  const existing = seoLiteralRedirects(src.slice(open, close + 1));
  const line = redirectLine(source, destination, t.host);
  if (o.revert) {
    const at = src.indexOf(line);
    if (at < 0 || src.indexOf(line, at + 1) >= 0) return fail(`${t.file} does not hold the bot's redirect line for ${source} once.`, { existingRedirects: existing });
    const ls = src.lastIndexOf("\n", at);
    return { ok: true, edits: [{ path: t.file, before: src, after: src.slice(0, ls) + src.slice(at + line.length) }], summary: `${t.file}: redirect ${source} removed`, existingRedirects: existing };
  }
  if (existing.some((r) => r.source === source)) return fail(`${t.file} already redirects ${source}.`, { existingRedirects: existing });
  const next = /\n([ \t]*)\S/.exec(src.slice(open + 1, close));
  const indent = next ? next[1] : "      ";
  const after = `${src.slice(0, open + 1)}
${indent}${line}${src.slice(open + 1)}`;
  return { ok: true, edits: [{ path: t.file, before: src, after }], summary: `${t.file}: 301 ${source} -> ${destination}`, existingRedirects: existing };
}
async function editCode(change, map, read, o) {
  const file = text(change.field).replace(/^\/+/, "");
  const allowed = (map.codeChangePaths || []).filter(Boolean);
  if (!allowed.length) return fail(`The ${map.siteId} edit map allows no code_change.`);
  if (!file || file.includes("..") || !allowed.some((p) => file.startsWith(p))) return fail(`${file} is not under a code_change path for ${map.siteId} (${allowed.join(", ")}).`);
  const src = await read(file);
  if (src === null) return fail(`${file} is not in the repo at the base.`);
  const { from, to } = fromTo(change, o);
  if (!from) return fail("A code_change needs the exact text it replaces (before).");
  const at = src.indexOf(from);
  if (at < 0) return fail(`${file} at the base does not contain the text the change replaces.`);
  if (src.indexOf(from, at + 1) >= 0) return fail(`${file} contains the text the change replaces more than once.`);
  if (from === to) return fail("The change writes the text already there.");
  return { ok: true, edits: [{ path: file, before: src, after: src.slice(0, at) + to + src.slice(at + from.length) }], summary: `${file}: code change` };
}
var decodeHtml = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d2) => String.fromCodePoint(Number(d2))).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, "\xA0").replace(/&amp;/g, "&");
var oneLineText = (s) => decodeHtml(s).replace(/\s+/g, " ").trim();
var escHtmlText = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
var escHtmlAttr = (s) => escHtmlText(s).replace(/"/g, "&quot;");
function htmlSlot(src, field) {
  const all = (re2) => [...src.matchAll(re2)];
  if (field === "title" || field === "h1") {
    const tag = field === "title" ? "title" : "h1";
    const hits2 = all(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi"));
    if (hits2.length > 1) return `the page has ${hits2.length} <${tag}> elements`;
    if (!hits2.length) return null;
    const inner = hits2[0][1];
    if (/<[a-z!/]/i.test(inner)) return `the <${tag}> holds markup, not plain text`;
    const start2 = hits2[0].index + hits2[0][0].indexOf(">") + 1;
    return { range: { start: start2, end: start2 + inner.length }, value: oneLineText(inner) };
  }
  const re = field === "meta_description" ? /<meta\b[^>]*\bname\s*=\s*["']description["'][^>]*>/gi : /<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi;
  const attr = field === "meta_description" ? "content" : "href";
  const hits = all(re);
  if (hits.length > 1) return `the page has ${hits.length} ${field === "meta_description" ? "meta descriptions" : "canonical links"}`;
  if (!hits.length) return null;
  const tagText = hits[0][0];
  const m = new RegExp(`\\b${attr}\\s*=\\s*"([^"]*)"`, "i").exec(tagText);
  if (!m) return `the ${field === "meta_description" ? "meta description" : "canonical link"} has no double-quoted ${attr}`;
  const start = hits[0].index + m.index + m[0].indexOf('"') + 1;
  return { range: { start, end: start + m[1].length }, value: oneLineText(m[1]) };
}
async function editStaticHtml(change, t, field, read, o) {
  const src = await read(t.file);
  if (src === null) return fail(`${t.file} is not in the repo at the base.`);
  const slot = htmlSlot(src, field);
  if (typeof slot === "string") return fail(`${t.file}: ${slot}.`);
  const { from: rawFrom, to: rawTo } = fromTo(change, o);
  const norm = (v) => field === "canonical" && v.trim() ? seoUrlKeyOf(v.trim(), change.url) : v.replace(/\s+/g, " ").trim();
  const from = norm(rawFrom);
  const to = norm(rawTo);
  const label = field === "h1" ? "H1" : field === "meta_description" ? "meta description" : field;
  if (!slot) {
    if (field !== "canonical" || from !== "" || !to) return fail(`${t.file} has no ${label} to replace.`);
    const head = src.search(/<\/head>/i);
    if (head < 0) return fail(`${t.file} has no </head>.`);
    const ls = src.lastIndexOf("\n", head) + 1;
    const indent = /^[ \t]*/.exec(src.slice(ls))[0];
    const tag = `${indent}<link rel="canonical" href="${escHtmlAttr(to)}">
`;
    const at = src.slice(ls, head).trim() ? head : ls;
    const after = at === ls ? src.slice(0, ls) + tag + src.slice(ls) : `${src.slice(0, head)}<link rel="canonical" href="${escHtmlAttr(to)}">${src.slice(head)}`;
    return { ok: true, edits: [{ path: t.file, before: src, after }], summary: `${t.file}: canonical ${to} added` };
  }
  const current = field === "canonical" ? seoUrlKeyOf(slot.value, change.url) : slot.value;
  if (current !== from) return fail(`${t.file}: the ${label} is "${slot.value}" at the base, not the "${rawFrom}" the change was planned on.`);
  if (from === to) return fail("The change writes the value already there.");
  if (!to) {
    if (field !== "canonical") return fail(`The PR lane never empties the ${label}.`);
    const tagStart = src.lastIndexOf("<", slot.range.start);
    const tagEnd = src.indexOf(">", slot.range.end) + 1;
    const ls = src.lastIndexOf("\n", tagStart) + 1;
    const own = !src.slice(ls, tagStart).trim() && src[tagEnd] === "\n";
    const after = own ? src.slice(0, ls) + src.slice(tagEnd + 1) : src.slice(0, tagStart) + src.slice(tagEnd);
    return { ok: true, edits: [{ path: t.file, before: src, after }], summary: `${t.file}: canonical removed` };
  }
  const encoded = field === "title" || field === "h1" ? escHtmlText(to) : escHtmlAttr(to);
  return { ok: true, edits: [{ path: t.file, before: src, after: splice(src, slot.range, encoded) }], summary: `${t.file}: ${label} "${slot.value}" -> "${to}"` };
}
function seoUrlKeyOf(url, base) {
  try {
    const u = new URL(url, base);
    u.hash = "";
    if (u.pathname !== "/" && u.pathname.endsWith("/")) u.pathname = u.pathname.replace(/\/+$/, "");
    return u.toString();
  } catch (e) {
    return url;
  }
}
async function planSeoPrEdit(change, map, read, o = {}) {
  var _a;
  if (change.siteId !== map.siteId) return fail(`The change is for ${change.siteId}, the edit map for ${map.siteId}.`);
  if (change.kind !== "redirect" && change.kind !== "code_change" && hostOf(change.url) !== hostOf(map.origin)) return fail(`${change.url} is not on ${map.origin}.`);
  if (change.kind === "redirect") {
    if (hostOf(change.url) !== hostOf(map.origin)) return fail(`${change.url} is not on ${map.origin}.`);
    return editRedirect(change, map, read, o);
  }
  if (change.kind === "code_change") return editCode(change, map, read, o);
  const path = seoPrPath(change.url, map.origin);
  if (!path) return fail(`${change.url} is not a URL.`);
  const page = (_a = map.pages) == null ? void 0 : _a[path];
  const pj = map.postsJson;
  const slug = pj && path.startsWith(pj.urlPrefix.replace(/\/?$/, "/")) ? decodeURIComponent(path.slice(pj.urlPrefix.replace(/\/?$/, "/").length)) : null;
  if (change.kind === "schema") {
    if (page == null ? void 0 : page.jsonLd) return editJsonLd(change, page.jsonLd, read, o);
    if (pj && slug) return editPostsJson(change, pj, slug, "schema", read, o);
    return fail(`The ${map.siteId} edit map names no JSON-LD file for ${path}.`);
  }
  if (change.kind === "h1") {
    if (page == null ? void 0 : page.html) return editStaticHtml(change, page.html, "h1", read, o);
    return fail(`The PR lane writes an H1 only on a static HTML page; the ${map.siteId} edit map names none for ${path}.`);
  }
  const field = seoPrField(change);
  if (!field) return fail(`The PR lane does not write ${change.kind} ${change.field}.`);
  if (page == null ? void 0 : page.html) return editStaticHtml(change, page.html, field, read, o);
  if (page == null ? void 0 : page.metadata) return editMetadata(change, page.metadata, field, read, o);
  if (pj && slug) return editPostsJson(change, pj, slug, field, read, o);
  return fail(`The ${map.siteId} edit map does not say where ${path}'s metadata lives.`);
}
function seoPrEditMapProblems(map) {
  var _a, _b, _c;
  const p = [];
  if (!map.siteId) p.push("siteId is empty");
  if (!/^[\w.-]+\/[\w.-]+$/.test(map.repo || "")) p.push(`repo "${map.repo}" is not owner/name`);
  try {
    if (!/^https:$/.test(new URL(map.origin).protocol)) p.push("origin is not https");
  } catch (e) {
    p.push(`origin "${map.origin}" is not a URL`);
  }
  for (const [path, t] of Object.entries(map.pages || {})) {
    if (!path.startsWith("/")) p.push(`page key "${path}" is not a path`);
    if (((_a = t.metadata) == null ? void 0 : _a.file.startsWith("/")) || ((_b = t.jsonLd) == null ? void 0 : _b.file.startsWith("/")) || ((_c = t.html) == null ? void 0 : _c.file.startsWith("/"))) p.push(`${path}: files are repo-relative`);
  }
  if (map.postsJson && !map.postsJson.urlPrefix.startsWith("/")) p.push("postsJson.urlPrefix is not a path");
  return p;
}

// src/pr-lane-github.ts
var SEO_PR_GITHUB_TOKEN_ENV = "SEO_PR_GITHUB_TOKEN";
var SeoGithubStopError = class extends Error {
  constructor(status, where) {
    super(`GitHub answered ${status} on ${where}: stopping the PR lane (first vendor error).`);
    this.status = status;
    this.vendorStop = true;
    this.name = "SeoGithubStopError";
  }
};
var isSeoGithubStopError = (e) => Boolean(e && typeof e === "object" && e.vendorStop === true);
function b64encode(s) {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
  return btoa(bin);
}
function b64decode(s) {
  const bin = atob(String(s || "").replace(/\s+/g, ""));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
var toPull = (p) => {
  var _a, _b, _c;
  const merged = Boolean(p.merged || p.merged_at);
  return { number: p.number, url: p.html_url, state: p.state === "open" ? "open" : "closed", merged, mergeSha: merged ? p.merge_commit_sha || null : null, headSha: p.head.sha, headBranch: p.head.ref, body: (_a = p.body) != null ? _a : null, baseSha: (_c = (_b = p.base) == null ? void 0 : _b.sha) != null ? _c : null };
};
function seoGithubRestClient(o) {
  var _a;
  const token = String(o.token || "");
  if (!token) throw new Error(`seoGithubRestClient: no token (${SEO_PR_GITHUB_TOKEN_ENV}).`);
  const api = (o.apiBase || "https://api.github.com").replace(/\/$/, "");
  const f = (_a = o.fetch) != null ? _a : ((url, init) => fetch(url, init));
  const enc = (p) => p.split("/").map(encodeURIComponent).join("/");
  async function call(method, path, body, okMissing = false) {
    const res = await f(`${api}${path}`, __spreadValues({
      method,
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json", "User-Agent": "hskrg-seo-pr-lane" }
    }, body !== void 0 ? { body: JSON.stringify(body) } : {}));
    if (res.status === 401 || res.status === 403 || res.status === 429) throw new SeoGithubStopError(res.status, `${method} ${path.split("?")[0]}`);
    if (res.status === 404 && okMissing) return null;
    if (!res.ok) throw new Error(`GitHub ${method} ${path.split("?")[0]} answered ${res.status}.`);
    return await res.json();
  }
  return {
    async branchSha(repo, branch) {
      var _a2, _b;
      const r = await call("GET", `/repos/${repo}/git/ref/heads/${enc(branch)}`, void 0, true);
      return (_b = (_a2 = r == null ? void 0 : r.object) == null ? void 0 : _a2.sha) != null ? _b : null;
    },
    async readFile(repo, path, ref) {
      const r = await call("GET", `/repos/${repo}/contents/${enc(path)}?ref=${encodeURIComponent(ref)}`, void 0, true);
      if (!r || r.type !== "file") return null;
      if (r.encoding === "base64") return b64decode(r.content || "");
      if (!r.sha) return null;
      const blob = await call("GET", `/repos/${repo}/git/blobs/${r.sha}`);
      return blob && blob.encoding === "base64" ? b64decode(blob.content || "") : null;
    },
    async createBranch(repo, branch, fromSha) {
      await call("POST", `/repos/${repo}/git/refs`, { ref: `refs/heads/${branch}`, sha: fromSha });
    },
    async writeFile(repo, w) {
      const cur = await call("GET", `/repos/${repo}/contents/${enc(w.path)}?ref=${encodeURIComponent(w.branch)}`, void 0, true);
      const r = await call("PUT", `/repos/${repo}/contents/${enc(w.path)}`, __spreadValues({ message: w.message, content: b64encode(w.content), branch: w.branch }, (cur == null ? void 0 : cur.sha) ? { sha: cur.sha } : {}));
      return r.commit.sha;
    },
    async openPullRequest(repo, p) {
      return toPull(await call("POST", `/repos/${repo}/pulls`, { title: p.title, head: p.head, base: p.base, body: p.body, maintainer_can_modify: true }));
    },
    async findPullRequest(repo, headBranch) {
      const owner = repo.split("/")[0];
      const list = await call("GET", `/repos/${repo}/pulls?state=all&head=${encodeURIComponent(`${owner}:${headBranch}`)}&per_page=5`);
      return list && list.length ? toPull(list[0]) : null;
    },
    async getPullRequest(repo, number) {
      return toPull(await call("GET", `/repos/${repo}/pulls/${number}`));
    },
    async deployState(repo, sha, environment) {
      var _a2;
      const deps = await call("GET", `/repos/${repo}/deployments?sha=${encodeURIComponent(sha)}&environment=${encodeURIComponent(environment)}&per_page=5`);
      if (!deps || !deps.length) return "none";
      let pending = false;
      for (const d2 of deps) {
        const st = await call("GET", `/repos/${repo}/deployments/${d2.id}/statuses?per_page=1`);
        const s = st && ((_a2 = st[0]) == null ? void 0 : _a2.state);
        if (s === "success") return "success";
        if (s === "pending" || s === "queued" || s === "in_progress" || !s) pending = true;
      }
      return pending ? "pending" : "failure";
    }
  };
}
function seoGithubClientFromEnv(env, o = {}) {
  const token = env[SEO_PR_GITHUB_TOKEN_ENV];
  return token ? seoGithubRestClient({ token, fetch: o.fetch }) : null;
}

// ../preflight/dist/index.js
var PREFLIGHT_BLOCKER_LABEL = {
  "source-material": "source material",
  "missing-asset": "missing asset",
  "channel-or-brand-rule": "a channel or brand rule",
  "account-or-connection": "an account or connection problem",
  "missing-generator-option": "a missing generator option",
  unknown: "an unknown cause"
};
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
  const registry3 = {
    register(check) {
      assertPreflightCheck(check);
      if (check.appliesTo.sources && (!check.appliesTo.sources.length || check.appliesTo.sources.some((x) => !/^[a-z0-9][a-z0-9-]*$/.test(String(x))))) {
        throw new Error(`Preflight check ${check.id}: appliesTo.sources must be non-empty lowercase ids.`);
      }
      if (byId.has(check.id)) throw new Error(`Preflight check ${check.id} is already registered.`);
      byId.set(check.id, scope(check));
      return registry3;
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
  for (const c of checks) registry3.register(c);
  return registry3;
}
var PREFLIGHT_CAUSE_MAX = 30;
var PREFLIGHT_CAUSE_ATTEMPTS_MAX = 20;
var INPUT_KEYS_MAX = 12;
function cut(text3, max) {
  return String(text3 != null ? text3 : "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[email]").slice(0, max);
}
function safeCauseInputs(raw) {
  const out = {};
  for (const [k, v] of Object.entries(raw || {})) {
    if (Object.keys(out).length >= INPUT_KEYS_MAX) break;
    const key2 = String(k).slice(0, 40);
    if (v === null || typeof v === "boolean") out[key2] = v;
    else if (typeof v === "number") {
      if (Number.isFinite(v)) out[key2] = Math.round(v * 100) / 100;
    } else if (typeof v === "string") {
      if (v.length <= 40 && !v.includes("@") && !/\d{7,}/.test(v)) out[key2] = v;
    }
  }
  return out;
}
function safeCauseMeasured(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (typeof v !== "string") return null;
  if (v.length > 40 || v.includes("@") || /\d{7,}/.test(v)) return null;
  return cut(v, 40);
}
function safeCauseLimit(v) {
  const out = safeCauseMeasured(v);
  return typeof out === "boolean" ? String(out) : out;
}
function scrubCause(c) {
  return __spreadProps(__spreadValues({}, c), {
    title: cut(c.title, 120),
    desk: cut(c.desk, 40),
    brand: cut(c.brand, 60),
    workspace: cut(c.workspace, 80),
    itemId: cut(c.itemId, 120),
    generator: safeGenerator(c.generator),
    inputs: safeCauseInputs(c.inputs),
    measured: safeCauseMeasured(c.measured),
    limit: safeCauseLimit(c.limit),
    reason: cut(c.reason, 200),
    attempts: (c.attempts || []).map((s) => {
      const out = __spreadProps(__spreadValues({}, s), { changed: cut(s.changed, 200) });
      if ("measured" in s) out.measured = safeCauseMeasured(s.measured);
      if ("reason" in s) out.reason = cut(s.reason, 200);
      return out;
    })
  });
}
function safeGenerator(g) {
  if (!g || typeof g !== "object") return null;
  const r = g;
  const fn = cut(r.fn, 80).trim();
  if (!fn) return null;
  const opt = (k, max = 80) => typeof r[k] === "string" && String(r[k]).trim() ? { [k]: cut(r[k], max).trim() } : {};
  return __spreadValues(__spreadValues(__spreadValues(__spreadValues(__spreadValues({ fn }, opt("pkg")), opt("version", 40)), opt("template")), opt("promptHash", 64)), opt("model", 60));
}
function preflightCausesFromAttempts(opts) {
  var _a;
  const ctx = opts.context || {};
  const causes = /* @__PURE__ */ new Map();
  for (const a of opts.attempts) {
    const failing = new Map(a.failures.map((f) => [f.checkId, f]));
    for (const [id, cause] of causes) {
      const step3 = a.steps.find((s) => s.checkId === id);
      const still = failing.get(id);
      cause.attempts.push(__spreadValues(__spreadValues({
        via: "retry",
        n: a.n,
        at: a.at,
        changed: a.error ? "The retry errored; nothing changed." : step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).",
        passed: !still
      }, still ? { measured: safeCauseMeasured(still.measured), reason: cut(still.reason, 200) } : {}), a.error ? { reason: cut(a.error, 200) } : {}));
    }
    for (const f of a.failures) {
      if (causes.has(f.checkId)) continue;
      const input = opts.inputAt ? opts.inputAt(a.n) : void 0;
      const gen = typeof ctx.generator === "function" ? input !== void 0 ? ctx.generator(f.checkId, input) : null : (_a = ctx.generator) != null ? _a : null;
      let inputs = {};
      try {
        inputs = ctx.inputs && input !== void 0 ? safeCauseInputs(ctx.inputs(input, f.checkId)) : {};
      } catch (e) {
        inputs = {};
      }
      causes.set(f.checkId, __spreadProps(__spreadValues({
        checkId: f.checkId,
        version: f.version,
        title: cut(f.title, 120),
        desk: cut(ctx.desk || "", 40),
        brand: cut(ctx.brand || "", 60),
        workspace: cut(ctx.workspace || "", 80),
        itemId: cut(ctx.itemId || "", 120),
        kind: opts.target.kind
      }, opts.target.channel ? { channel: opts.target.channel } : {}), {
        generator: safeGenerator(gen),
        inputs,
        measured: safeCauseMeasured(f.measured),
        limit: safeCauseLimit(f.limit),
        reason: cut(f.reason, 200),
        blocker: f.blocker,
        at: a.at,
        attempts: [
          {
            via: a.n === 0 ? opts.recheck ? "recheck" : "create" : "retry",
            n: a.n,
            at: a.at,
            changed: a.n === 0 ? opts.recheck ? "Checked again." : "First check." : "A retry for another check brought this one in.",
            passed: false,
            measured: safeCauseMeasured(f.measured),
            reason: cut(f.reason, 200)
          }
        ]
      }));
    }
  }
  return [...causes.values()].slice(0, PREFLIGHT_CAUSE_MAX);
}
var stepKey = (s) => `${s.via}|${s.n}|${s.at}`;
function capSteps(steps) {
  if (steps.length <= PREFLIGHT_CAUSE_ATTEMPTS_MAX) return steps;
  return [steps[0], ...steps.slice(steps.length - (PREFLIGHT_CAUSE_ATTEMPTS_MAX - 1))];
}
function mergePreflightCauses(previous, next, at) {
  const prev = (previous || []).filter((c) => c && typeof c === "object" && c.checkId);
  if (!prev.length) return next.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps([...c.attempts]) }));
  const out = prev.map(scrubCause);
  const byId = new Map(out.map((c) => [c.checkId, c]));
  const seenNow = /* @__PURE__ */ new Set();
  for (const n of next) {
    seenNow.add(n.checkId);
    const old = byId.get(n.checkId);
    if (!old) {
      out.push(__spreadProps(__spreadValues({}, n), { attempts: [...n.attempts] }));
      byId.set(n.checkId, out[out.length - 1]);
      continue;
    }
    const have = new Set(old.attempts.map(stepKey));
    for (const s of n.attempts) if (!have.has(stepKey(s))) old.attempts.push(s);
    if (!old.generator && n.generator) old.generator = n.generator;
    if (!Object.keys(old.inputs || {}).length && Object.keys(n.inputs).length) old.inputs = n.inputs;
    for (const k of ["desk", "brand", "workspace", "itemId"]) if (!old[k] && n[k]) old[k] = n[k];
  }
  for (const c of out) {
    if (seenNow.has(c.checkId)) continue;
    const last = c.attempts[c.attempts.length - 1];
    if (last && last.passed) continue;
    if (c.attempts.some((s) => s.at === at && s.via === "recheck")) continue;
    c.attempts.push({ via: "recheck", n: 0, at, changed: "Checked again.", passed: true });
  }
  return out.map((c) => __spreadProps(__spreadValues({}, c), { attempts: capSteps(c.attempts) })).slice(-PREFLIGHT_CAUSE_MAX);
}
var PREFLIGHT_MAX_RETRIES = 3;
function safePreflightText(text3, max = 500) {
  return String(text3 || "").replace(/Bearer\s+\S+/gi, "Bearer [redacted]").replace(/(access_token|refresh_token|client_secret|api_key|key|token|signature|X-Amz-Signature)=([^&\s]+)/gi, "$1=[redacted]").replace(/sk-[A-Za-z0-9_-]{8,}/g, "[redacted]").slice(0, max);
}
async function runPreflight(registry3, input, target, opts = {}) {
  const checks = registry3.forTarget(target.kind, target.channel);
  const failures = [];
  const requiredPassed = [];
  for (const check of checks) {
    const f = await runOne(check, input, opts, requiredPassed);
    if (f) failures.push(f);
  }
  return { pass: failures.length === 0, checks: checks.map((c) => `${c.id}@${c.version}`), failures, requiredPassed };
}
async function runOne(check, input, opts = {}, requiredPassed = []) {
  var _a, _b, _c, _d;
  try {
    const r = await check.run(input);
    if (r.notApplicable) {
      if (check.required) requiredPassed.push(check.id);
      return null;
    }
    if (r.skipped && (r.missingFact && check.requireFacts && opts.requireFacts || check.required)) {
      return {
        checkId: check.id,
        version: check.version,
        title: check.title,
        measured: "not measured",
        limit: "measured",
        reason: `Not measured, so not passed: ${r.reason || "the fact this check needs is missing."} This check must be measured before approve or publish.`,
        blocker: check.required ? (_a = r.blocker) != null ? _a : check.ladder[0].blocker : "unknown"
      };
    }
    if (r.pass && !r.skipped && check.required) requiredPassed.push(check.id);
    if (r.pass || r.skipped) return null;
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: (_b = r.measured) != null ? _b : null,
      limit: (_c = r.limit) != null ? _c : null,
      reason: r.reason || `${check.title} failed.`,
      blocker: (_d = r.blocker) != null ? _d : check.ladder[0].blocker
    };
  } catch (err) {
    return {
      checkId: check.id,
      version: check.version,
      title: check.title,
      measured: null,
      limit: null,
      reason: `The check itself errored: ${safePreflightText(err instanceof Error ? err.message : String(err), 300)}`,
      blocker: "unknown"
    };
  }
}
function nextDirectives(registry3, failures, n, tried, usedSteps, skip2) {
  var _a, _b;
  for (let bump = 0; bump < PREFLIGHT_MAX_RETRIES; bump++) {
    const steps = [];
    const directives = [];
    const skipped = [];
    for (const f of failures) {
      const check = registry3.get(f.checkId);
      if (!check) continue;
      const floor = ((_a = usedSteps.get(f.checkId)) != null ? _a : 0) + 1;
      let idx = Math.max(n, floor) + bump;
      while (idx <= 3 && skip2) {
        const why = skip2(f.checkId, idx, check.ladder[idx - 1]);
        if (!why) break;
        skipped.push({ checkId: f.checkId, step: idx, label: check.ladder[idx - 1].label, reason: why.reason, blocker: (_b = why.blocker) != null ? _b : "missing-generator-option" });
        idx++;
      }
      if (idx > 3) continue;
      const step3 = check.ladder[idx - 1];
      steps.push({ checkId: f.checkId, step: idx, label: step3.label });
      directives.push(...step3.directives);
    }
    if (!directives.length) return skipped.length ? { directives, steps, key: "", skipped } : null;
    const key2 = directivesKey(directives);
    if (!tried.has(key2)) return { directives, steps, key: key2, skipped };
  }
  return null;
}
async function runPreflightWithRetries(opts) {
  var _a, _b, _c, _d;
  const now = (_a = opts.now) != null ? _a : (() => /* @__PURE__ */ new Date());
  const max = Math.min((_b = opts.maxRetries) != null ? _b : PREFLIGHT_MAX_RETRIES, PREFLIGHT_MAX_RETRIES);
  let input = opts.input;
  const inputs = [input];
  let run = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
  const attempts = [{ n: 0, at: now().toISOString(), directives: [], steps: [], failures: run.failures }];
  const tried = /* @__PURE__ */ new Set();
  const usedSteps = /* @__PURE__ */ new Map();
  const skipped = /* @__PURE__ */ new Map();
  const skip2 = opts.regenerate && opts.supports ? (_checkId, _step, ladderStep) => {
    var _a2;
    const why = ladderStep.directives.map((d2) => opts.supports(d2, input));
    if (why.some((w) => !w)) return null;
    return { directive: ladderStep.directives[0], reason: why.map((w) => w.reason).join(" "), blocker: (_a2 = why[0].blocker) != null ? _a2 : "missing-generator-option" };
  } : void 0;
  for (let n = 1; n <= max && !run.pass && opts.regenerate; n++) {
    const pick = nextDirectives(opts.registry, run.failures, n, tried, usedSteps, skip2);
    if (!pick) break;
    for (const s of pick.skipped) {
      skipped.set(`${s.checkId}:${s.step}`, s);
      usedSteps.set(s.checkId, Math.max((_c = usedSteps.get(s.checkId)) != null ? _c : 0, s.step));
    }
    if (!pick.directives.length) break;
    tried.add(pick.key);
    for (const s of pick.steps) usedSteps.set(s.checkId, s.step);
    const attempt = { n, at: now().toISOString(), directives: pick.directives, steps: pick.steps, failures: [] };
    try {
      const out = await opts.regenerate(pick.directives, run.failures, { attempt: n, input, steps: pick.steps });
      input = out.input;
      if ((_d = out.unsupported) == null ? void 0 : _d.length) {
        attempt.unsupported = out.unsupported.map((u) => __spreadProps(__spreadValues({}, u), { reason: safePreflightText(u.reason, 300) }));
      }
      run = await runPreflight(opts.registry, input, opts.target, { requireFacts: opts.requireFacts });
    } catch (err) {
      attempt.error = safePreflightText(err instanceof Error ? err.message : String(err));
    }
    attempt.failures = run.failures;
    attempts.push(attempt);
    inputs[n] = input;
  }
  const fingerprint = opts.fingerprint ? opts.fingerprint(input) : "";
  const record = buildPreflightRecord({
    registry: opts.registry,
    target: opts.target,
    attempts,
    checks: run.checks,
    pass: run.pass,
    fingerprint,
    at: now(),
    skipped: [...skipped.values()],
    requiredPassed: run.requiredPassed,
    cause: { context: opts.cause, inputAt: (n) => inputs[n], previous: opts.previous }
  });
  return { record, input };
}
function plainValue(v) {
  if (v === null || v === void 0 || v === "") return "";
  return typeof v === "number" ? String(Math.round(v * 100) / 100) : String(v);
}
function whyFailedText(f) {
  const m = plainValue(f.measured);
  const l = plainValue(f.limit);
  const reason = f.reason.trim();
  if (!m && !l) return reason;
  if (m && reason.includes(m) || l && reason.includes(l)) return reason;
  return `${reason} (measured ${m || "unknown"}, limit ${l || "unknown"}).`;
}
function reviewItem(registry3, last, attempts, allSkipped = []) {
  var _a, _b, _c, _d, _e, _f;
  const check = registry3.get(last.checkId);
  const retries = [];
  for (const a of attempts) {
    if (a.n === 0) continue;
    const step3 = a.steps.find((s) => s.checkId === last.checkId);
    const stillFailing = a.failures.find((f) => f.checkId === last.checkId);
    const unsupported2 = (a.unsupported || []).filter((u) => {
      var _a2;
      return !step3 || ((_a2 = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _a2.directives.some((d2) => directivesKey([d2]) === directivesKey([u.directive])));
    });
    let blocker2 = (_a = stillFailing == null ? void 0 : stillFailing.blocker) != null ? _a : last.blocker;
    let stillFailed;
    if (a.error) {
      blocker2 = "unknown";
      stillFailed = `The retry errored: ${a.error}`;
    } else if (unsupported2.length) {
      blocker2 = (_b = unsupported2[0].blocker) != null ? _b : "missing-generator-option";
      stillFailed = unsupported2.map((u) => u.reason).join(" ");
    } else if (stillFailing) {
      blocker2 = step3 ? stillFailing.blocker !== last.blocker ? stillFailing.blocker : (_d = (_c = check == null ? void 0 : check.ladder[step3.step - 1]) == null ? void 0 : _c.blocker) != null ? _d : stillFailing.blocker : stillFailing.blocker;
      stillFailed = whyFailedText(stillFailing);
    } else {
      stillFailed = "Passed on this retry, but a later retry for another check brought it back.";
    }
    retries.push({ n: a.n, changed: step3 ? `Step ${step3.step}: ${step3.label}` : "Nothing for this check (another check was being fixed).", stillFailed, blocker: blocker2 });
  }
  const skipped = allSkipped.filter((s) => s.checkId === last.checkId).sort((a, b) => a.step - b.step);
  const blocker = retries.length ? retries[retries.length - 1].blocker : skipped.length ? skipped[skipped.length - 1].blocker : last.blocker;
  const skippedText = skipped.length ? ` Skipped for a missing generator option: ${skipped.map((s) => `step ${s.step} (${s.label})`).join(", ")}.` : "";
  const summary = retries.length ? `${retries.length} automatic ${retries.length === 1 ? "retry" : "retries"} did not fix it.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : skipped.length ? `No automatic retry could run: every remaining step needs a generator option this desk does not have.${skippedText} The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.` : `No automatic retry was available here (the generator was not called). The blocker is ${PREFLIGHT_BLOCKER_LABEL[blocker]}.`;
  return {
    checkId: last.checkId,
    version: last.version,
    title: last.title,
    whyFailed: whyFailedText(last),
    measured: last.measured,
    limit: last.limit,
    whyNotAutomatic: __spreadValues({ blocker, summary, retries }, skipped.length ? { skipped } : {}),
    whatItTakes: { criteria: (_e = check == null ? void 0 : check.howToPass) != null ? _e : last.reason, manualFix: (_f = check == null ? void 0 : check.manualFix) != null ? _f : "" }
  };
}
function buildPreflightRecord(opts) {
  var _a, _b, _c, _d, _e, _f, _g, _h;
  const last = opts.attempts[opts.attempts.length - 1];
  const review = opts.pass ? [] : last.failures.map((f) => reviewItem(opts.registry, f, opts.attempts, opts.skipped));
  const at = ((_a = opts.at) != null ? _a : /* @__PURE__ */ new Date()).toISOString();
  const prevCauses = (_c = (_b = opts.cause) == null ? void 0 : _b.previous) == null ? void 0 : _c.causes;
  let causes = [];
  try {
    const fresh = preflightCausesFromAttempts({
      attempts: opts.attempts,
      target: opts.target,
      context: (_d = opts.cause) == null ? void 0 : _d.context,
      inputAt: (_e = opts.cause) == null ? void 0 : _e.inputAt,
      recheck: Boolean((_f = opts.cause) == null ? void 0 : _f.previous)
    });
    causes = mergePreflightCauses(prevCauses, fresh, ((_g = opts.attempts[0]) == null ? void 0 : _g.at) || at);
  } catch (e) {
    causes = prevCauses ? [...prevCauses] : [];
  }
  return __spreadValues(__spreadValues(__spreadValues({
    schema: 1,
    status: opts.pass ? "passed" : "needs_review",
    target: opts.target,
    fingerprint: opts.fingerprint,
    checks: opts.checks,
    attempts: opts.attempts,
    review,
    howToPass: review.map((r) => `${r.title}: ${r.whatItTakes.criteria}`),
    at
  }, ((_h = opts.skipped) == null ? void 0 : _h.length) ? { skipped: [...opts.skipped] } : {}), opts.requiredPassed ? { requiredPassed: [...opts.requiredPassed] } : {}), (causes == null ? void 0 : causes.length) ? { causes } : {});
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
var d = (kind, set) => ({ kind, set });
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
var STOP = new Set(
  "a an the and or but so of to in on at for from by with into onto over under about as is are was were be been being it its this that these those you your yours we our us they their them he she his her i me my not no do does did can could will would should just than then there here what when where which who how all any each one more most very too also up out off get got have has had".split(" ")
);
var MODEL_QA_MAX_OUTPUT_TOKENS = 4096;
var GEMINI_QA_DEFAULT_MODEL = "gemini-2.5-flash";
async function withModelQaTimeout(p, ms) {
  let timer;
  try {
    return await Promise.race([
      p,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`timed out after ${ms} ms`)), ms);
      })
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}
var errText = (err) => err instanceof Error ? err.message.slice(0, 200) : "error";
function geminiQaApiKey(apiKey) {
  var _a;
  return apiKey !== void 0 ? apiKey : String(typeof process !== "undefined" && ((_a = process.env) == null ? void 0 : _a.GEMINI_API_KEY) || "").trim();
}
function geminiGenerateCaller(o) {
  var _a;
  const fetchImpl = o.fetchImpl || fetch;
  const body = JSON.stringify({
    contents: [{ role: "user", parts: o.parts }],
    generationConfig: { temperature: 0, maxOutputTokens: (_a = o.maxOutputTokens) != null ? _a : MODEL_QA_MAX_OUTPUT_TOKENS, responseMimeType: "application/json", thinkingConfig: { thinkingBudget: 0 } }
  });
  return async () => {
    var _a2, _b, _c, _d, _e;
    try {
      const res = await withModelQaTimeout(
        fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${o.model}:generateContent`, { method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": o.apiKey }, body }),
        o.timeoutMs
      );
      if (!res.ok) return { error: `The model answered HTTP ${(_a2 = res.status) != null ? _a2 : "?"}.`, retry: res.status === 429 || res.status === 408 || ((_b = res.status) != null ? _b : 500) >= 500 };
      const json = await res.json();
      return { text: (((_e = (_d = (_c = json.candidates) == null ? void 0 : _c[0]) == null ? void 0 : _d.content) == null ? void 0 : _e.parts) || []).map((p) => p.text || "").join("") };
    } catch (err) {
      return { error: `${o.errorPrefix || "The final QA could not run"}: ${errText(err)}`, retry: true };
    }
  };
}
async function runModelQaTries(askModel, parse, o) {
  var _a;
  let error = "The final QA could not run.";
  const tries = Math.max(1, Math.floor(o.tries));
  for (let attempt = 0; attempt < tries; attempt++) {
    const got = await askModel();
    if ("error" in got) {
      error = got.error;
      if (!got.retry) break;
      continue;
    }
    if (!String((_a = got.text) != null ? _a : "").trim()) {
      error = "The model gave an empty answer.";
      continue;
    }
    const value = parse(String(got.text));
    if (value === null || value === void 0) {
      error = o.unreadable || "The model answer could not be read (not the required JSON).";
      continue;
    }
    return { ok: true, value };
  }
  return { ok: false, reason: `${error} (after ${tries} ${tries === 1 ? "try" : "tries at most"})`.slice(0, 300) };
}
function modelQaJson(text3) {
  const raw = String(text3 != null ? text3 : "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "");
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const j = JSON.parse(raw.slice(start, end + 1));
    return j && typeof j === "object" && !Array.isArray(j) ? j : null;
  } catch (e) {
    return null;
  }
}
var qaModelError = (reason) => ({ status: "error", failures: [{ check: "qa.model", reason: reason.slice(0, 300) }], model: "", at: (/* @__PURE__ */ new Date()).toISOString() });
function coerceModelQaResult(r) {
  if (!r || typeof r !== "object") return qaModelError("The final QA gave no answer.");
  const x = r;
  const failures = Array.isArray(x.failures) ? x.failures.filter((f) => f && typeof f.check === "string").map((f) => ({ check: f.check, reason: String(f.reason || "").slice(0, 300) })) : null;
  if (!failures) return qaModelError("The final QA answer had no failure list.");
  if (x.status === "passed" && !failures.length) return { status: "passed", failures: [], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "failed" && failures.length) return { status: "failed", failures, model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  if (x.status === "error") return { status: "error", failures: failures.length ? failures : [{ check: "qa.model", reason: "The final QA could not run." }], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()) };
  return qaModelError(`The final QA answer could not be read (status ${String(x.status).slice(0, 40)}).`);
}
function createModelQaCache(max = 500) {
  const map = /* @__PURE__ */ new Map();
  return {
    get: (key2) => key2 ? map.get(key2) : void 0,
    remember(key2, r) {
      if (key2 && (r.status === "passed" || r.status === "failed")) {
        if (map.size >= max) map.delete(map.keys().next().value);
        map.set(key2, r);
      }
      return r;
    },
    clear: () => map.clear()
  };
}

// src/cannibalization.ts
var key = (query) => query.trim().toLowerCase();
function mergePages(rows) {
  var _a;
  const acc = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const cur = (_a = acc.get(r.page)) != null ? _a : { clicks: 0, impressions: 0, weighted: 0 };
    cur.clicks += r.clicks;
    cur.impressions += r.impressions;
    cur.weighted += r.position * Math.max(r.impressions, 1);
    acc.set(r.page, cur);
  }
  return [...acc.entries()].map(([url, v]) => ({
    url,
    clicks: v.clicks,
    impressions: v.impressions,
    position: Math.round(v.weighted / Math.max(v.impressions, 1) * 10) / 10
  }));
}
function cannibalizationSeverity(pages) {
  var _a, _b;
  const total = pages.reduce((n, p) => n + p.impressions, 0);
  const second = (_b = (_a = pages[1]) == null ? void 0 : _a.impressions) != null ? _b : 0;
  const share = total > 0 ? second / total : 0;
  if (pages.length >= 3 || share >= 0.35) return "high";
  if (share >= 0.2) return "medium";
  return "low";
}
function detectCannibalization(rows, opts = {}) {
  var _a, _b, _c;
  const minImpressions = (_a = opts.minImpressions) != null ? _a : 20;
  const maxGap = (_b = opts.maxPositionGap) != null ? _b : 15;
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.query || !r.page) continue;
    const g = (_c = groups.get(key(r.query))) != null ? _c : { query: r.query.trim(), rows: [] };
    g.rows.push(r);
    groups.set(key(r.query), g);
  }
  const hits = [];
  for (const g of groups.values()) {
    const eligible = mergePages(g.rows).filter((p) => p.impressions >= minImpressions).sort((a, b) => b.impressions - a.impressions || a.url.localeCompare(b.url));
    if (eligible.length < 2) continue;
    const anchor = eligible[0];
    const pages = eligible.filter((p) => Math.abs(p.position - anchor.position) <= maxGap);
    if (pages.length < 2) continue;
    hits.push({ query: g.query, pages, severity: cannibalizationSeverity(pages) });
  }
  const total = (h) => h.pages.reduce((n, p) => n + p.impressions, 0);
  return hits.sort((a, b) => total(b) - total(a) || a.query.localeCompare(b.query));
}

// src/facts-sourced.ts
function kitApprovedFacts(kit) {
  if (!kit) return [];
  const proof = (kit.proof || []).map((p) => String(p || "").trim()).filter(Boolean);
  const offers = (kit.offers || []).flatMap((o) => [o == null ? void 0 : o.label, o == null ? void 0 : o.terms].map((t) => String(t || "").trim()).filter(Boolean));
  return [...proof, ...offers];
}
var normClaimText = (s) => String(s || "").toLowerCase().replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();
function claimProse(text3) {
  return String(text3 || "").replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, " ").replace(/\bhttps?:\/\/\S+/gi, " ").replace(/\bwww\.\S+/gi, " ").replace(/^[ \t]*#{1,6}[ \t]+/gm, "").replace(/^[ \t]*(?:\d+[.)]|[-*+])[ \t]+/gm, "");
}
var NUMBER = new RegExp("(?<![A-Za-z0-9_$\xA3\u20AC.,])[$\xA3\u20AC]?\\s?\\d(?:[\\d,]*\\d)?(?:\\.\\d+)?(?:\\s?(?:%|percent\\b))?", "gi");
var QUOTED = /["“]([^"“”\n]{3,}?)["”]/g;
var OFFER = /\b(?:free\s+(?:trial|month|months|week|weeks|setup|set-up|consultation|consult|demo|plan|forever|for\s+life)|(?:\d+\s?%|\$\s?\d+)\s+off|discount(?:ed|s)?|coupon(?:s)?|promo(?:tion(?:al)?)?\s+code|money[- ]back|no\s+credit\s+card(?:\s+required)?|first\s+month\s+free)\b/gi;
var LABEL_BEFORE = /\b(?:step|tip|part|phase|stage|chapter|section|lesson|item|no\.?|number)\s*#?\s*$/i;
function exemptNumber(raw, before) {
  const token = raw.trim();
  if (/^(?:19|20)\d\d$/.test(token)) return true;
  if (/^\d+$/.test(token) && LABEL_BEFORE.test(before)) return true;
  return false;
}
var NUM_WORD = "(?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?(?:\\s+hundred)?";
var WORD_UNIT = "(?:percent|per\\s?cent|%|x\\b|times|hours?|hrs?|minutes?|mins?|days?|weeks?|months?|years?|dollars?|bucks|stars|customers|users|schools|clients|families|parents|members|teams|ptos|ptas|organizations|groups|districts|volunteers|donors|reviews|events|signups|sign-ups)";
var NUMBER_WORDS = new RegExp(
  [
    `\\b${NUM_WORD}\\s*${WORD_UNIT}\\b`,
    `\\b(?:a\\s+)?dozens?\\s+(?:of\\s+)?${WORD_UNIT}\\b`,
    `\\b(?:hundreds|thousands|millions)\\s+of\\s+${WORD_UNIT}\\b`,
    `\\bhalf\\s+(?:of\\s+)?(?:the\\s+|all\\s+|their\\s+|your\\s+)?(?:time|${WORD_UNIT})\\b`,
    `\\b(?:double|triple|quadruple|twice|halve)[sd]?\\s+(?:the\\s+|their\\s+|your\\s+)?(?:time|speed|revenue|funds|donations|participation|results|${WORD_UNIT})\\b`,
    `\\bcut\\s+(?:\\w+\\s+){0,3}in\\s+half\\b`
  ].join("|"),
  "gi"
);
function numberToken(raw) {
  return normClaimText(raw).replace(/\s+/g, "").replace(/percent$/, "%");
}
function numberSourced(raw, factsText) {
  var _a;
  const token = numberToken(raw);
  const facts = normClaimText(factsText);
  const digits = token.replace(/^[$£€]/, "").replace(/%$/, "");
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const sign = (_a = token.match(/^[$£€]/)) == null ? void 0 : _a[0];
  const pct = token.endsWith("%");
  const re = new RegExp(`(^|[^\\d.,])${sign ? `${esc(sign)}\\s?` : ""}${esc(digits)}(?![\\d]|[.,]\\d)${pct ? "\\s?(?:%|percent\\b)" : ""}`, "i");
  return re.test(facts);
}
var claimKey = (c) => `${c.kind}:${normClaimText(c.text)}`;
function findClaims(text3) {
  var _a, _b;
  const prose = claimProse(text3);
  const claims = [];
  for (const m of prose.matchAll(NUMBER)) {
    if (exemptNumber(m[0], prose.slice(Math.max(0, ((_a = m.index) != null ? _a : 0) - 24), (_b = m.index) != null ? _b : 0))) continue;
    claims.push({ kind: "number", text: m[0].trim() });
  }
  for (const m of prose.matchAll(NUMBER_WORDS)) claims.push({ kind: "number-word", text: m[0].trim() });
  for (const m of prose.matchAll(QUOTED)) {
    const inner = m[1].trim();
    if (inner.split(/\s+/).length >= 3) claims.push({ kind: "quote", text: inner });
  }
  for (const line of prose.split("\n")) {
    const q = line.match(/^[ \t]*>[ \t]?(.*)$/);
    if (q && q[1].trim().split(/\s+/).length >= 3) claims.push({ kind: "quote", text: q[1].trim() });
  }
  for (const m of prose.match(OFFER) || []) claims.push({ kind: "offer", text: m.trim() });
  const seen = /* @__PURE__ */ new Set();
  return claims.filter((c) => {
    const k = claimKey(c);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}
function claimSourced(claim, approved) {
  const facts = normClaimText(approved.join(" \n "));
  if (!facts) return false;
  if (claim.kind === "number") return numberSourced(claim.text, facts);
  return facts.includes(normClaimText(claim.text));
}
function introducedClaims(before, after) {
  const had = new Set(findClaims(before).map(claimKey));
  return findClaims(after).filter((c) => !had.has(claimKey(c)));
}

// src/seo-production-switch.ts
var SEO_PRODUCTION_ENV = "SEO_PRODUCTION_ENABLED";
var SEO_PRODUCTION_OFF_LOG = "seo production off: SEO_PRODUCTION_ENABLED not true";
var SEO_PRODUCTION_OFF_BANNER = "SEO production off";
var SEO_PAUSED_HTTP_STATUS = 423;
var SEO_PRODUCTION_OFF_CODE = "seo_production_off";
var SEO_SITE_WRITES_PAUSED_ENV = "SEO_SITE_WRITES_PAUSED";
var SEO_SITE_WRITES_PAUSED_LOG = 'seo site writes paused: SEO_SITE_WRITES_PAUSED is not "false"';
var SEO_SITE_WRITES_PAUSED_BANNER = "SEO site writes paused";
var SEO_SITE_WRITES_PAUSED_CODE = "seo_site_writes_paused";
function processEnv() {
  try {
    return typeof process !== "undefined" && process && process.env ? process.env : void 0;
  } catch (e) {
    return void 0;
  }
}
function logLine(line, log) {
  try {
    ;
    (log != null ? log : console.info)(line);
  } catch (e) {
  }
}
function isSeoProductionEnabled(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SEO_PRODUCTION_ENV]) === "true";
  } catch (e) {
    return false;
  }
}
function isSeoSiteWritesPaused(env) {
  try {
    const source = env != null ? env : processEnv();
    return (source == null ? void 0 : source[SEO_SITE_WRITES_PAUSED_ENV]) !== "false";
  } catch (e) {
    return true;
  }
}
var SeoProductionDisabledError = class extends Error {
  constructor(where) {
    super(`${SEO_PRODUCTION_OFF_LOG} (${where})`);
    this.code = SEO_PRODUCTION_OFF_CODE;
    this.paused = true;
    this.status = SEO_PAUSED_HTTP_STATUS;
    this.banner = SEO_PRODUCTION_OFF_BANNER;
    this.name = "SeoProductionDisabledError";
  }
};
var SeoSiteWritesPausedError = class extends Error {
  constructor(where) {
    super(`${SEO_SITE_WRITES_PAUSED_LOG} (${where})`);
    this.code = SEO_SITE_WRITES_PAUSED_CODE;
    this.paused = true;
    this.siteWritesPaused = true;
    this.status = SEO_PAUSED_HTTP_STATUS;
    this.banner = SEO_SITE_WRITES_PAUSED_BANNER;
    this.name = "SeoSiteWritesPausedError";
  }
};
function seoProductionGate(where, opts = {}) {
  if (isSeoProductionEnabled(opts.env)) return true;
  logLine(`${SEO_PRODUCTION_OFF_LOG} (${where})`, opts.log);
  return false;
}
function seoSiteWriteGate(where, opts = {}) {
  if (opts.undo) return true;
  if (!isSeoProductionEnabled(opts.env)) {
    logLine(`${SEO_PRODUCTION_OFF_LOG} (${where})`, opts.log);
    return false;
  }
  if (isSeoSiteWritesPaused(opts.env)) {
    logLine(`${SEO_SITE_WRITES_PAUSED_LOG} (${where})`, opts.log);
    return false;
  }
  return true;
}
function assertSeoSiteWriteAllowed(where, opts = {}) {
  if (opts.undo) return;
  if (!isSeoProductionEnabled(opts.env)) throw new SeoProductionDisabledError(where);
  if (isSeoSiteWritesPaused(opts.env)) throw new SeoSiteWritesPausedError(where);
}

// src/refresh-plan.ts
function seoPageKey(url) {
  const raw = String(url || "").trim();
  try {
    const u = new URL(raw.includes("://") ? raw : `https://x.invalid${raw.startsWith("/") ? "" : "/"}${raw}`);
    const path = (u.pathname.replace(/\/+$/, "") || "/").toLowerCase();
    return raw.includes("://") ? `${u.host.replace(/^www\./, "").toLowerCase()}${path}` : path;
  } catch (e) {
    return raw.toLowerCase();
  }
}

// src/sha256.ts
var K2 = new Uint32Array([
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
function sha256Hex(text3) {
  const bytes = new TextEncoder().encode(String(text3 != null ? text3 : ""));
  const bitLen = bytes.length * 8;
  const total = Math.ceil((bytes.length + 9) / 64) * 64;
  const msg = new Uint8Array(total);
  msg.set(bytes);
  msg[bytes.length] = 128;
  const view = new DataView(msg.buffer);
  view.setUint32(total - 8, Math.floor(bitLen / 4294967296));
  view.setUint32(total - 4, bitLen >>> 0);
  const h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
  const w = new Uint32Array(64);
  const rotr = (x, n) => x >>> n | x << 32 - n;
  for (let off = 0; off < total; off += 64) {
    for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
      w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
    }
    let [a, b, c, d2, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = e & f ^ ~e & g;
      const t1 = hh + S1 + ch + K2[i] + w[i] >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = a & b ^ a & c ^ b & c;
      const t2 = S0 + maj >>> 0;
      hh = g;
      g = f;
      f = e;
      e = d2 + t1 >>> 0;
      d2 = c;
      c = b;
      b = a;
      a = t1 + t2 >>> 0;
    }
    h[0] = h[0] + a >>> 0;
    h[1] = h[1] + b >>> 0;
    h[2] = h[2] + c >>> 0;
    h[3] = h[3] + d2 >>> 0;
    h[4] = h[4] + e >>> 0;
    h[5] = h[5] + f >>> 0;
    h[6] = h[6] + g >>> 0;
    h[7] = h[7] + hh >>> 0;
  }
  return [...h].map((x) => x.toString(16).padStart(8, "0")).join("");
}

// src/preflight.ts
var SEO_CHANGE_HASH_VERSION = "seo-change-v2";
function seoChangePayloadHash(change) {
  var _a;
  return sha256Hex(JSON.stringify([change.kind, String((_a = change.after) != null ? _a : "")]));
}
function seoChangeVersionHash(change) {
  return sha256Hex(JSON.stringify([SEO_CHANGE_HASH_VERSION, change.siteId, change.objectType, change.objectId, change.field, change.liveBeforeHash, seoChangePayloadHash(change)]));
}
var SEO_CHANGE_TARGET = { kind: "page", channel: "seo-change" };
var SEO_POST_APPLY_TARGET = { kind: "page", channel: "seo-post-apply" };
var seoPreflightTarget = (stage) => stage === "post-apply" ? SEO_POST_APPLY_TARGET : SEO_CHANGE_TARGET;
var SEO_CHANGE_LIMITS = { titleMin: 30, titleMax: 60, metaMin: 110, metaMax: 160, maxRemoval: 0.05, maxAvgSentenceWords: 25, maxSentenceWords: 40 };
var PRE = { kinds: ["page"], channels: [SEO_CHANGE_TARGET.channel] };
var POST = { kinds: ["page"], channels: [SEO_POST_APPLY_TARGET.channel] };
var ok = (reason = "OK", measured) => __spreadValues({ pass: true, reason }, measured !== void 0 ? { measured } : {});
var na = (reason) => ({ pass: true, notApplicable: true, reason: `Not applicable: ${reason}` });
var cap = (s) => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
var notMeasured = (reason) => ({ pass: true, skipped: true, missingFact: true, reason: cap(reason) });
var fail2 = (reason, measured, limit, blocker = "source-material") => ({ pass: false, reason, measured, limit, blocker });
var isTitle = (c) => c.kind === "meta" && /^(title|meta_title|seo_title)$/i.test(c.field);
var isMetaDescription = (c) => c.kind === "meta" && /description/i.test(c.field);
var isContent = (c) => c.kind === "content_refresh" || c.kind === "internal_link";
var COPY_KINDS = /* @__PURE__ */ new Set(["meta", "h1", "content_refresh", "internal_link"]);
var text2 = (s) => String(s != null ? s : "");
function changeLadder(id, what, codeRepair) {
  return [
    { label: `Ask the writer again with the failure note (${what})`, directives: [{ kind: "text", set: { repair: "reask", check: id } }], blocker: "source-material" },
    { label: `Ask the writer again, stricter: change only the ${what}, nothing it cannot source`, directives: [{ kind: "text", set: { repair: "reask-strict", check: id } }], blocker: "source-material" },
    {
      label: `Repair in code (${codeRepair}); still failing files a system-fix card and the change re-plans after the fix ships, never by hand`,
      directives: [{ kind: "text", set: { repair: "code", check: id, systemFix: true } }],
      blocker: "unknown"
    }
  ];
}
function postApplyLadder(id) {
  return [
    { label: "Re-check the live page with the failure note (cache purged)", directives: [{ kind: "publish", set: { recheck: true, check: id } }], blocker: "account-or-connection" },
    { label: "Re-apply the change from the undo snapshot, stricter (exact value only)", directives: [{ kind: "publish", set: { reapply: "strict", check: id } }], blocker: "account-or-connection" },
    {
      label: "Undo in code from the snapshot; file a system-fix card and the change re-plans after the fix ships, never by hand",
      directives: [{ kind: "publish", set: { undo: true, check: id, systemFix: true } }],
      blocker: "unknown"
    }
  ];
}
var NO_MANUAL = "No manual step: the writer is asked again with the note, then stricter, then the change is repaired in code; if it still fails a system-fix card is filed and the change re-plans after the fix ships.";
var NO_MANUAL_POST = "No manual step: the live page is re-checked, the change re-applied from its snapshot, then undone in code; if it still fails a system-fix card is filed.";
function absUrl(href, base) {
  try {
    const u = new URL(href, base);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    u.hash = "";
    return u.toString();
  } catch (e) {
    return null;
  }
}
function fetchFor(fetches, url) {
  var _a;
  if (!fetches) return null;
  if (fetches[url]) return fetches[url];
  const alt = url.endsWith("/") ? url.slice(0, -1) : `${url}/`;
  return (_a = fetches[alt]) != null ? _a : null;
}
var hostOf2 = (url) => {
  try {
    return new URL(url).host.toLowerCase();
  } catch (e) {
    return "";
  }
};
function seoContentLinks(content) {
  const out = [];
  const s = text2(content);
  for (const m of s.matchAll(/<a\b[^>]*?\bhref\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) out.push({ href: m[1].trim(), anchor: m[2].replace(/<[^>]+>/g, "").trim() });
  for (const m of s.matchAll(new RegExp('(?<!!)\\[([^\\]]*)\\]\\(\\s*<?([^)\\s>]+)>?(?:\\s+"[^"]*")?\\s*\\)', "g"))) out.push({ href: m[2].trim(), anchor: m[1].trim() });
  return out;
}
var SKIP_HREF = /^(?:#|mailto:|tel:|javascript:|data:|sms:)/i;
function countH1(content) {
  const s = text2(content);
  const html = (s.match(/<h1\b/gi) || []).length;
  const md = (s.match(/^[ \t]{0,3}#(?!#)[ \t]+\S/gm) || []).length;
  const setext = (s.match(/^[^\n#>\-*\s][^\n]*\n=+[ \t]*$/gm) || []).length;
  return html + md + setext;
}
var DASH = /[—–]/g;
var PLACEHOLDER = /\[[^\]\n]*\](?!\()|lorem ipsum|\{\{[^}]*\}\}|\bTODO\b|\bTBD\b|\bXXX\b/gi;
var countOf = (s, re) => (text2(s).match(re) || []).length;
function introducedPlaceholders(before, after) {
  const had = new Set((text2(before).match(PLACEHOLDER) || []).map((m) => m.toLowerCase()));
  return (text2(after).match(PLACEHOLDER) || []).filter((m) => !had.has(m.toLowerCase()));
}
function plainText(content) {
  return decodeEntities(
    text2(content).replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<\/(p|div|h[1-6]|li|br)>/gi, "\n").replace(/<[^>]+>/g, " ").replace(/^[ \t]*#{1,6}[ \t]+/gm, "")
  );
}
function decodeEntities(s) {
  return s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
}
function addedText(before, after) {
  const blocks = (s) => plainText(s).split(/\n+/).map((b) => b.replace(/\s+/g, " ").trim()).filter(Boolean);
  const had = new Set(blocks(before).map((b) => b.toLowerCase()));
  return blocks(after).filter((b) => !had.has(b.toLowerCase())).join("\n");
}
function sentences(s) {
  return (text2(s).replace(/\s+/g, " ").match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || []).map((x) => x.trim()).filter((x) => /\w/.test(x));
}
var wordCount = (s) => (s.match(/[A-Za-z0-9'’]+/g) || []).length;
var normTitle = (s) => decodeEntities(text2(s)).toLowerCase().replace(/\s+/g, " ").trim();
function queriesForPage(rows, url) {
  const key2 = seoPageKey(url);
  return new Set(rows.filter((r) => seoPageKey(r.page) === key2).map((r) => normClaimText(r.query)));
}
var seoContentNotEmptyCheck = {
  id: "seo.content-not-empty",
  version: 1,
  title: "The new value is written",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => text2(change.after).trim() ? ok() : fail2("The value to write is empty.", 0, "some text"),
  howToPass: "The change has a value to write; an SEO change never writes an empty title, description, heading, schema or post.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.content-not-empty", "empty value", "restore the live value and drop the change")
};
var seoContentChangedCheck = {
  id: "seo.content-changed",
  version: 1,
  title: "The change changes something",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => text2(change.after) !== text2(change.before) ? ok() : fail2("The write would not change anything (the new value equals the live value).", "unchanged", "changed"),
  howToPass: "The new value differs from the live value it was planned against.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.content-changed", "unchanged value", "re-read the live value and re-plan")
};
var seoNoLargeRemovalCheck = {
  id: "seo.no-large-removal",
  version: 1,
  title: "No large removal of body copy",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isContent(change)) return na("only content edits remove body copy.");
    const was = text2(change.before).length;
    if (!was) return ok("Nothing was live to remove.", 0);
    const shrink = 1 - text2(change.after).length / was;
    const pct = Math.round(Math.max(0, shrink) * 1e3) / 10;
    if (shrink <= SEO_CHANGE_LIMITS.maxRemoval) return ok(`Removes ${pct}% of the post.`, pct);
    return fail2(`The write would remove ${pct}% of the post (limit 5%).`, pct, 5);
  },
  howToPass: "A content edit removes at most 5% of the live post; an SEO change adds or swaps, never cuts body copy.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-large-removal", "removed copy", "restore the removed blocks from the live value")
};
var seoRequiredLinkCheck = {
  id: "seo.required-link",
  version: 1,
  title: "Required link is in the content",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!isContent(change)) return na("only content edits carry links.");
    if (!facts.links) return notMeasured("the links this content must contain were not given.");
    const must = (facts.links.mustLinkTo || []).filter(Boolean);
    const hrefs = new Set(seoContentLinks(change.after).flatMap((l) => [l.href, absUrl(l.href, change.url) || l.href]));
    const missing = must.filter((h) => !hrefs.has(h) && !hrefs.has(absUrl(h, change.url) || h));
    if (!missing.length) return ok(must.length ? `Links to ${must.join(", ")}.` : "No link is required.", must.length);
    return fail2(`The written content does not contain the link to ${missing.join(", ")}.`, missing.join(", "), "every required link");
  },
  howToPass: "Every link the change must add is in the content to write.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.required-link", "missing link", "insert the required link on its anchor")
};
var seoNoDashesCheck = {
  id: "seo.no-dashes",
  version: 1,
  title: "No long dashes",
  group: "Brand voice",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!COPY_KINDS.has(change.kind)) return na("this change writes no copy.");
    const added = countOf(change.after, DASH) - (isContent(change) ? countOf(change.before, DASH) : 0);
    return added > 0 ? fail2(`Uses ${added} long dash${added > 1 ? "es" : ""}: use a comma, period or "and" instead.`, added, 0, "channel-or-brand-rule") : ok();
  },
  howToPass: 'The new copy has no long dashes; it uses a comma, a period or "and".',
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-dashes", "dashes", "replace each long dash with a comma")
};
var seoNoPlaceholderCheck = {
  id: "seo.no-placeholder",
  version: 1,
  title: "No placeholder text",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (change.kind === "code_change") return na("a code change is checked by its pull request.");
    const hits = introducedPlaceholders(isContent(change) ? change.before : "", change.after);
    return hits.length ? fail2(`Has a placeholder (${hits.slice(0, 3).join(", ")}): write the real text.`, hits.length, 0) : ok();
  },
  howToPass: "The change is real text, with no square-bracket notes, filler text, TODO marks or merge tags.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-placeholder", "placeholder", "drop the placeholder and the sentence it sits in")
};
var seoTitleLengthCheck = {
  id: "seo.title-length",
  version: 1,
  title: "Title length",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isTitle(change)) return na("only a page title change.");
    const n = text2(change.after).trim().length;
    const { titleMin: lo, titleMax: hi } = SEO_CHANGE_LIMITS;
    return n >= lo && n <= hi ? ok(`${n} characters.`, n) : fail2(`title is ${n} characters: keep it ${lo} to ${hi}`, n, `${lo} to ${hi}`);
  },
  howToPass: `A page title is ${SEO_CHANGE_LIMITS.titleMin} to ${SEO_CHANGE_LIMITS.titleMax} characters.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.title-length", "title length", "cut the title at a word to 60 characters")
};
var seoMetaLengthCheck = {
  id: "seo.meta-length",
  version: 1,
  title: "Meta description length",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!isMetaDescription(change)) return na("only a meta description change.");
    const n = text2(change.after).trim().length;
    const { metaMin: lo, metaMax: hi } = SEO_CHANGE_LIMITS;
    return n >= lo && n <= hi ? ok(`${n} characters.`, n) : fail2(`description is ${n} characters: keep it ${lo} to ${hi}`, n, `${lo} to ${hi}`);
  },
  howToPass: `A meta description is ${SEO_CHANGE_LIMITS.metaMin} to ${SEO_CHANGE_LIMITS.metaMax} characters.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.meta-length", "description length", "cut the description at a word to 160 characters")
};
var seoTitleUniqueCheck = {
  id: "seo.title-unique",
  version: 1,
  title: "Title is unique on the site",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!isTitle(change)) return na("only a page title change.");
    if (!facts.siteTitles) return notMeasured("the site's other page titles (crawl) were not loaded.");
    const mine = seoPageKey(change.url);
    const t = normTitle(change.after);
    const dup = facts.siteTitles.filter((p) => seoPageKey(p.url) !== mine && normTitle(p.title) === t).map((p) => p.url);
    if (!dup.length) return ok(`Unique among ${facts.siteTitles.length} titles.`, 0);
    return fail2(`The title is already used by ${dup.slice(0, 3).join(", ")}.`, dup.length, 0);
  },
  howToPass: "The new title is used by no other page on the site, and by no other change in the same batch.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.title-unique", "duplicate title", "append the page's own heading to the title")
};
var seoCanonicalValidCheck = {
  id: "seo.canonical-valid",
  version: 1,
  title: "Canonical resolves on the same host",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind !== "canonical") return na("only a canonical change.");
    const target = absUrl(text2(change.after).trim(), change.url);
    if (!target || !/^https?:\/\//i.test(text2(change.after).trim())) return fail2(`The canonical "${text2(change.after).trim()}" is not an absolute URL.`, text2(change.after).trim(), "absolute URL");
    if (hostOf2(target) !== hostOf2(change.url)) return fail2(`The canonical points to another host (${hostOf2(target)}, page is on ${hostOf2(change.url)}).`, hostOf2(target), hostOf2(change.url), "channel-or-brand-rule");
    const f = fetchFor(facts.fetches, target);
    if (!f) return notMeasured(`${target} was not fetched.`);
    if (f.status >= 300 && f.status < 400) return fail2(`The canonical ${target} is a redirect (${f.status}${f.location ? ` to ${f.location}` : ""}).`, f.status, 200);
    if (f.status !== 200) return fail2(`The canonical ${target} answers ${f.status}.`, f.status, 200);
    return ok(`${target} answers 200 on the same host.`, 200);
  },
  howToPass: "The canonical is an absolute URL on the same host that answers 200 itself (not a redirect).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.canonical-valid", "canonical", "set the canonical to the page's own final URL")
};
var seoH1SingleCheck = {
  id: "seo.h1-single",
  version: 1,
  title: "One H1 on the page",
  group: "Copy",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind === "h1") {
      if (!facts.page) return notMeasured("the live page's H1 count (crawl) was not loaded.");
      if (!text2(change.after).trim()) return fail2("The new H1 is empty.", 0, 1);
      const n2 = Math.max(1, facts.page.h1Count);
      return n2 === 1 ? ok("One H1.", 1) : fail2(`The page has ${n2} H1s; replacing one leaves ${n2}.`, n2, 1);
    }
    if (change.kind !== "content_refresh") return na("only an H1 or content change.");
    if (!facts.page) return notMeasured("whether the template prints its own H1 (crawl) was not loaded.");
    const n = countH1(change.after) + (facts.page.templateH1 ? 1 : 0);
    if (n === 1) return ok("One H1.", 1);
    return fail2(n === 0 ? "The page would have no H1." : `The page would have ${n} H1s.`, n, 1);
  },
  howToPass: "After the change the page has exactly one H1 (the template H1 plus any in the body).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.h1-single", "H1", "demote every extra H1 to an H2")
};
var SEO_SCHEMA_REQUIRED_PROPS = {
  Organization: ["name", "url"],
  LocalBusiness: ["name", "address"],
  ProfessionalService: ["name", "address"],
  Store: ["name", "address"],
  WebSite: ["name", "url"],
  WebPage: ["name"],
  AboutPage: ["name"],
  ContactPage: ["name"],
  Article: ["headline"],
  BlogPosting: ["headline"],
  NewsArticle: ["headline"],
  FAQPage: ["mainEntity"],
  Question: ["name", "acceptedAnswer"],
  Answer: ["text"],
  BreadcrumbList: ["itemListElement"],
  ListItem: ["position"],
  Product: ["name"],
  Service: ["name"],
  HowTo: ["name", "step"],
  HowToStep: ["text"],
  Person: ["name"],
  Event: ["name", "startDate", "location"],
  Offer: ["price"],
  AggregateRating: ["ratingValue"],
  Review: ["reviewRating", "author"],
  Rating: ["ratingValue"],
  PostalAddress: ["addressLocality"],
  ImageObject: ["url"],
  VideoObject: ["name", "thumbnailUrl", "uploadDate"],
  SoftwareApplication: ["name"]
};
function schemaNodes(value, out = []) {
  if (Array.isArray(value)) for (const v of value) schemaNodes(v, out);
  else if (value && typeof value === "object") {
    const node = value;
    if ("@type" in node) out.push(node);
    for (const [k, v] of Object.entries(node)) if (k !== "@context") schemaNodes(v, out);
  }
  return out;
}
var typesOf = (n) => (Array.isArray(n["@type"]) ? n["@type"] : [n["@type"]]).map((t) => String(t != null ? t : ""));
function schemaClaims(schema) {
  const out = [];
  for (const n of schemaNodes(schema)) {
    const types = typesOf(n);
    if (types.includes("AggregateRating") || types.includes("Rating")) {
      for (const k of ["ratingValue", "reviewCount", "ratingCount"]) if (n[k] != null && n[k] !== "") out.push({ path: `${types[0]}.${k}`, claim: { kind: "number", text: String(n[k]) } });
    }
    if (types.includes("Offer") || types.includes("AggregateOffer")) {
      for (const k of ["price", "lowPrice", "highPrice"]) if (n[k] != null && n[k] !== "") out.push({ path: `${types[0]}.${k}`, claim: { kind: "number", text: String(n[k]) } });
    }
    if (types.includes("Review") && typeof n.reviewBody === "string" && n.reviewBody.trim()) out.push({ path: "Review.reviewBody", claim: { kind: "quote", text: n.reviewBody.trim() } });
  }
  return out;
}
var seoSchemaValidCheck = {
  id: "seo.schema-valid",
  version: 1,
  title: "Schema is valid and claims only kit facts",
  group: "Compliance",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (change.kind !== "schema") return na("only a schema change.");
    let parsed;
    try {
      parsed = JSON.parse(text2(change.after).replace(/^\s*<script[^>]*>|<\/script>\s*$/gi, ""));
    } catch (err) {
      return fail2(`The schema is not valid JSON (${err instanceof Error ? err.message.slice(0, 80) : "parse error"}).`, "invalid JSON", "JSON-LD");
    }
    const nodes = schemaNodes(parsed);
    if (!nodes.length) return fail2("The schema has no @type.", 0, "a known @type");
    const problems = [];
    for (const n of nodes) {
      const types = typesOf(n);
      const known = types.filter((t) => SEO_SCHEMA_REQUIRED_PROPS[t]);
      if (!known.length) {
        problems.push(`unknown @type ${types.join("/") || "(empty)"}`);
        continue;
      }
      for (const t of known) for (const p of SEO_SCHEMA_REQUIRED_PROPS[t]) if (n[p] == null || n[p] === "" || Array.isArray(n[p]) && !n[p].length) problems.push(`${t} needs ${p}`);
    }
    if (problems.length) return fail2(`The schema is incomplete: ${problems.slice(0, 5).join("; ")}.`, problems.length, 0);
    const claims = schemaClaims(parsed);
    if (!claims.length) return ok(`${nodes.length} schema node(s), no rating, price or review claim.`, 0);
    const approved = kitApprovedFacts(facts.kit);
    if (!facts.kit || !approved.length) return notMeasured(`the schema claims ${claims.map((c) => c.path).join(", ")}, and the brand kit's proof and offers were not loaded (or are empty).`);
    const bad2 = claims.filter((c) => !claimSourced(c.claim, approved));
    if (!bad2.length) return ok(`All ${claims.length} rating, price and review claim(s) come from the kit.`, 0);
    return fail2(`The schema claims ${bad2.map((c) => `${c.path} ${c.claim.text}`).join(", ")}, which the brand kit's proof and offers do not list.`, bad2.length, 0, "source-material");
  },
  howToPass: "The schema parses, every node has a known type with its required properties, and every rating, review count, price or review quote is word for word in the brand kit's proof or offers.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.schema-valid", "schema", "drop unsourced ratings, reviews and prices and fill required properties from the page")
};
var seoLinksResolveCheck = {
  id: "seo.links-resolve",
  version: 1,
  title: "Every link resolves (200, no redirect)",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    var _a;
    if (!isContent(change) && change.kind !== "redirect") return na("this change adds no link.");
    const hrefs = change.kind === "redirect" ? [text2(change.after).trim()] : seoContentLinks(change.after).map((l) => l.href).filter((h) => !SKIP_HREF.test(h));
    const banned = new Set((((_a = facts.links) == null ? void 0 : _a.mustNotLinkTo) || []).map((h) => absUrl(h, change.url) || h));
    const problems = [];
    const missing = [];
    for (const h of [...new Set(hrefs)]) {
      const u = absUrl(h, change.url);
      if (!u) {
        problems.push(`${h} is not a web URL`);
        continue;
      }
      if (banned.has(u)) {
        problems.push(`${u} is on the must-not-link list`);
        continue;
      }
      const f = fetchFor(facts.fetches, u);
      if (!f) missing.push(u);
      else if (f.status >= 300 && f.status < 400) problems.push(`${u} redirects (${f.status}${f.location ? ` to ${f.location}` : ""})`);
      else if (f.status !== 200) problems.push(`${u} answers ${f.status}`);
    }
    if (problems.length) return fail2(`${problems.slice(0, 5).join("; ")}.`, problems.length, 0);
    if (missing.length) return notMeasured(`${missing.slice(0, 5).join(", ")} ${missing.length === 1 ? "was" : "were"} not fetched.`);
    return ok(`${hrefs.length} link(s) answer 200 with no redirect.`, 0);
  },
  howToPass: "Every link in the new content (and a redirect target) answers 200 itself, with no redirect, and none is on the must-not-link list.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.links-resolve", "links", "point each redirecting link at its final URL and unlink the rest")
};
var seoNoCannibalizationCheck = {
  id: "seo.no-cannibalization",
  version: 1,
  title: "No keyword cannibalization",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(isTitle(change) || change.kind === "h1" || isContent(change))) return na("this change targets no query.");
    if (!facts.gsc) return notMeasured("the Search Console query and page rows were not loaded.");
    const hits = detectCannibalization([...facts.gsc.rows]);
    const byQuery = new Map(hits.map((h) => [normClaimText(h.query), h]));
    const problems = [];
    const q = normClaimText(facts.primaryQuery || "");
    if (q && (isTitle(change) || change.kind === "h1" || change.kind === "content_refresh")) {
      const hit = byQuery.get(q);
      if (hit && seoPageKey(hit.pages[0].url) !== seoPageKey(change.url)) problems.push(`"${facts.primaryQuery}" belongs to ${hit.pages[0].url}, which ranks above this page for it`);
    }
    if (isContent(change)) {
      const was = new Set(seoContentLinks(change.before).map((l) => `${l.href}|${normClaimText(l.anchor)}`));
      for (const l of seoContentLinks(change.after)) {
        if (was.has(`${l.href}|${normClaimText(l.anchor)}`)) continue;
        const hit = byQuery.get(normClaimText(l.anchor));
        const target = absUrl(l.href, change.url);
        if (hit && target && seoPageKey(hit.pages[0].url) !== seoPageKey(target)) problems.push(`the anchor "${l.anchor}" points to ${target}, but ${hit.pages[0].url} owns that query`);
      }
    }
    if (!q && !isContent(change)) return notMeasured("the change names no primary query.");
    if (problems.length) return fail2(`${problems.slice(0, 4).join("; ")}.`, problems.length, 0);
    return ok("No other page owns the targeted queries.", 0);
  },
  howToPass: "The query the change targets (and every new link anchor) is not one another page on the site already ranks for ahead of it.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.no-cannibalization", "targeted query", "retarget the change to the page's own top query")
};
var seoKeywordIntentCheck = {
  id: "seo.keyword-intent",
  version: 1,
  title: "Targets a real Search Console query",
  group: "Channel rules",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(change.kind === "meta" || change.kind === "h1" || isContent(change))) return na("this change targets no query.");
    if (!facts.gsc) return notMeasured("the Search Console query and page rows were not loaded.");
    const problems = [];
    if (change.kind !== "internal_link") {
      const q = String(facts.primaryQuery || "").trim();
      if (!q) return notMeasured("the change names no primary query.");
      if (!queriesForPage(facts.gsc.rows, change.url).has(normClaimText(q))) problems.push(`"${q}" is not a Search Console query for ${change.url}`);
    }
    if (isContent(change)) {
      const was = new Set(seoContentLinks(change.before).map((l) => `${l.href}|${normClaimText(l.anchor)}`));
      const added = seoContentLinks(change.after).filter((l) => !SKIP_HREF.test(l.href) && !was.has(`${l.href}|${normClaimText(l.anchor)}`));
      for (const l of added) {
        const target = absUrl(l.href, change.url);
        if (!target || hostOf2(target) !== hostOf2(change.url)) continue;
        if (!queriesForPage(facts.gsc.rows, target).has(normClaimText(l.anchor))) problems.push(`the anchor "${l.anchor}" is not a Search Console query for ${target}`);
      }
      if (change.kind === "internal_link" && !added.length) return fail2("The internal link change adds no link.", 0, 1);
    }
    if (problems.length) return fail2(`${problems.slice(0, 4).join("; ")}.`, problems.length, 0);
    return ok("The primary query and every new anchor are real Search Console queries.", 0);
  },
  howToPass: "The primary query is one the page really gets in Search Console, and every new internal link's anchor is a real query for the page it links to.",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.keyword-intent", "query and anchors", "swap each anchor for the target page's top Search Console query")
};
var seoFactsSourcedCheck = {
  id: "seo.facts-sourced",
  version: 1,
  title: "Numbers, quotes and offers come from the brand kit",
  group: "Compliance",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    if (!(COPY_KINDS.has(change.kind) || change.kind === "schema")) return na("this change writes no copy.");
    if (!facts.kit) return notMeasured("the brand kit's approved proof and offers were not loaded.");
    const approved = kitApprovedFacts(facts.kit);
    if (change.kind === "content_refresh" && !approved.length) return notMeasured("the brand kit lists no proof and no offers, so the refresh has no sourced fact to add.");
    const claims = change.kind === "schema" ? [] : introducedClaims(change.before, change.after);
    if (!claims.length) return ok("Adds no number, quote or offer.", 0);
    if (!approved.length) return notMeasured(`the brand kit lists no proof and no offers, so ${claims.length} number(s), quote(s) or offer(s) cannot be sourced (${claims.slice(0, 4).map((c) => `"${c.text}"`).join(", ")}).`);
    const unsourced = claims.filter((c) => !claimSourced(c, approved));
    if (!unsourced.length) return ok(`All ${claims.length} number(s), quote(s) and offer(s) come from the kit.`, 0);
    return fail2(
      `Adds ${unsourced.length} number(s), quote(s) or offer(s) not in the brand kit's proof or offers: ${unsourced.slice(0, 8).map((c) => `"${c.text}"`).join(", ")}. Never invent stats, quotes or offers.`,
      unsourced.length,
      0
    );
  },
  howToPass: "Every number, statistic, quote and offer the change adds is word for word in the brand kit's approved proof or offers (a year or a step label is not a claim).",
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.facts-sourced", "unsourced facts", "drop every sentence with an unsourced number, quote or offer")
};
var seoReadabilityCheck = {
  id: "seo.readability",
  version: 1,
  title: "Reads easily",
  group: "Brand voice",
  appliesTo: PRE,
  required: true,
  requireFacts: true,
  run: ({ change }) => {
    if (!(isMetaDescription(change) || change.kind === "content_refresh")) return na("only a description or content change.");
    const added = change.kind === "content_refresh" ? addedText(change.before, change.after) : plainText(change.after);
    const list = sentences(added);
    if (!list.length) return na("the change adds no sentences.");
    const words = list.map(wordCount);
    const avg = Math.round(words.reduce((a, b) => a + b, 0) / list.length * 10) / 10;
    const longest = Math.max(...words);
    const { maxAvgSentenceWords: maxAvg, maxSentenceWords: maxOne } = SEO_CHANGE_LIMITS;
    if (avg > maxAvg) return fail2(`Sentences average ${avg} words (limit ${maxAvg}).`, avg, maxAvg, "channel-or-brand-rule");
    if (longest > maxOne) return fail2(`One sentence runs ${longest} words (limit ${maxOne}).`, longest, maxOne, "channel-or-brand-rule");
    return ok(`Sentences average ${avg} words; the longest is ${longest}.`, avg);
  },
  howToPass: `The new copy's sentences average ${SEO_CHANGE_LIMITS.maxAvgSentenceWords} words or fewer and none runs past ${SEO_CHANGE_LIMITS.maxSentenceWords} words.`,
  manualFix: NO_MANUAL,
  ladder: changeLadder("seo.readability", "long sentences", 'split long sentences at a comma or "and"')
};
function renderedHas(change, html) {
  var _a, _b, _c, _d, _e, _f;
  const page = decodeEntities(html);
  const want = decodeEntities(text2(change.after)).trim();
  const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  if (isTitle(change)) return norm(((_a = page.match(/<title[^>]*>([\s\S]*?)<\/title>/i)) == null ? void 0 : _a[1]) || "") === norm(want);
  if (isMetaDescription(change)) {
    const m = ((_b = page.match(/<meta[^>]+name=["']description["'][^>]*>/i)) == null ? void 0 : _b[0]) || "";
    return norm(((_c = m.match(/content=["']([^"']*)["']/i)) == null ? void 0 : _c[1]) || "") === norm(want);
  }
  if (change.kind === "h1") return [...page.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].some((m) => norm(m[1].replace(/<[^>]+>/g, "")) === norm(want));
  if (change.kind === "canonical") return norm(((_f = (_e = (_d = page.match(/<link[^>]+rel=["']canonical["'][^>]*>/i)) == null ? void 0 : _d[0]) == null ? void 0 : _e.match(/href=["']([^"']+)["']/i)) == null ? void 0 : _f[1]) || "") === norm(want);
  if (change.kind === "schema") {
    try {
      const types = new Set(schemaNodes(JSON.parse(want)).flatMap(typesOf));
      const blocks = [...page.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => {
        try {
          return schemaNodes(JSON.parse(m[1])).flatMap(typesOf);
        } catch (e) {
          return [];
        }
      });
      return [...types].every((t) => blocks.includes(t));
    } catch (e) {
      return false;
    }
  }
  if (isContent(change)) {
    const added = addedText(change.before, change.after).split("\n").filter(Boolean);
    const body = norm(plainText(page));
    return added.every((b) => body.includes(norm(b)));
  }
  return true;
}
var seoRenderOkCheck = {
  id: "seo.render-ok",
  version: 1,
  title: "Live page renders the change",
  group: "Channel rules",
  appliesTo: POST,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    const p = facts.postApply;
    if (!p) return notMeasured("the live page was not fetched after the write.");
    if (change.kind === "redirect") {
      const target = absUrl(text2(change.after).trim(), change.url);
      const loc = p.location ? absUrl(p.location, change.url) : null;
      if ((p.status === 301 || p.status === 308) && loc && target && loc === target) return ok(`${change.url} answers ${p.status} to ${target}.`, p.status);
      return fail2(`${change.url} answers ${p.status}${p.location ? ` to ${p.location}` : ""}; expected a 301 to ${target}.`, p.status, 301);
    }
    if (p.status !== 200) return fail2(`The live page answers ${p.status}.`, p.status, 200, "account-or-connection");
    if (!text2(p.html).trim()) return fail2("The live page is empty.", 0, "rendered HTML", "account-or-connection");
    if (!renderedHas(change, p.html)) return fail2(`The live page does not show the new ${change.field}.`, "missing", "the written value", "account-or-connection");
    return ok("The live page answers 200 and shows the change.", 200);
  },
  howToPass: "After the write the live page answers 200 (a redirect answers 301 to its target) and shows the exact new value.",
  manualFix: NO_MANUAL_POST,
  ladder: postApplyLadder("seo.render-ok")
};
var seoIndexableCheck = {
  id: "seo.indexable",
  version: 1,
  title: "Live page is indexable",
  group: "Channel rules",
  appliesTo: POST,
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    var _a, _b, _c;
    if (change.kind === "redirect") return na("a redirected URL is not meant to be indexed.");
    const p = facts.postApply;
    if (!p) return notMeasured("the live page was not fetched after the write.");
    if (typeof p.robotsAllowed !== "boolean") return notMeasured("robots.txt was not read.");
    const problems = [];
    if (p.status !== 200) problems.push(`answers ${p.status}`);
    if (!p.robotsAllowed) problems.push("robots.txt blocks it");
    if (/noindex|\bnone\b/i.test(text2(p.xRobotsTag))) problems.push(`X-Robots-Tag: ${p.xRobotsTag}`);
    for (const m of text2(p.html).matchAll(/<meta[^>]+name=["'](?:robots|googlebot)["'][^>]*>/gi)) if (/noindex|\bnone\b/i.test(m[0])) problems.push("meta robots noindex");
    const canonical = (_c = (_b = (_a = text2(p.html).match(/<link[^>]+rel=["']canonical["'][^>]*>/i)) == null ? void 0 : _a[0]) == null ? void 0 : _b.match(/href=["']([^"']+)["']/i)) == null ? void 0 : _c[1];
    const expect = change.kind === "canonical" ? absUrl(text2(change.after).trim(), change.url) : change.url;
    if (canonical && expect && seoPageKey(absUrl(canonical, change.url) || canonical) !== seoPageKey(expect)) problems.push(`canonical points to ${canonical}`);
    if (problems.length) return fail2(`The live page is not indexable: ${problems.join("; ")}.`, problems.length, 0, "account-or-connection");
    return ok("200, crawlable, no noindex, canonical to itself.", 0);
  },
  howToPass: "After the write the page answers 200, robots.txt allows it, nothing sets noindex and its canonical points to itself.",
  manualFix: NO_MANUAL_POST,
  ladder: postApplyLadder("seo.indexable")
};
var SEO_PREFLIGHT_CHECKS = [
  seoContentNotEmptyCheck,
  seoContentChangedCheck,
  seoNoLargeRemovalCheck,
  seoRequiredLinkCheck,
  seoNoDashesCheck,
  seoNoPlaceholderCheck,
  seoTitleLengthCheck,
  seoMetaLengthCheck,
  seoTitleUniqueCheck,
  seoCanonicalValidCheck,
  seoH1SingleCheck,
  seoSchemaValidCheck,
  seoLinksResolveCheck,
  seoNoCannibalizationCheck,
  seoKeywordIntentCheck,
  seoFactsSourcedCheck,
  seoReadabilityCheck,
  seoRenderOkCheck,
  seoIndexableCheck
];
var registry = null;
function seoPreflightRegistry() {
  registry != null ? registry : registry = createPreflightRegistry(SEO_PREFLIGHT_CHECKS);
  return registry;
}
function seoSystemFixCards(change, failures) {
  return failures.map((f) => ({
    marker: `seo-preflight:${change.siteId}:${f.checkId}`,
    checkId: f.checkId,
    title: `SEO preflight: "${f.title}" still fails after 3 automatic fixes`,
    body: [
      `Change: ${change.kind} ${change.field} on ${change.url} (version ${seoChangeVersionHash(change).slice(0, 12)}).`,
      `Why: ${f.reason}`,
      "The change is held and re-plans after the fix ships. No manual step: fix the planner, writer or check in code."
    ].join("\n")
  }));
}
function seoPreflightPassedFor(record, change, stage) {
  if (!record || record.status !== "passed" || record.fingerprint !== seoChangeVersionHash(change)) return false;
  const target = seoPreflightTarget(stage);
  const required = seoPreflightRegistry().forTarget(target.kind, target.channel).filter((c) => c.required).map((c) => c.id);
  const passed = new Set(record.requiredPassed || []);
  return required.every((id) => passed.has(id));
}

// src/final-qa.ts
var SEO_FINAL_QA_PROMPT_VERSION = "seo-final-qa/v1";
var SEO_FINAL_QA_MODEL = GEMINI_QA_DEFAULT_MODEL;
var SEO_PING_KINDS = /* @__PURE__ */ new Set(["indexnow", "sitemap", "ping", "sitemap_submit"]);
function seoChangeNeedsFinalQa(kind) {
  return !SEO_PING_KINDS.has(String(kind || "").toLowerCase());
}
var SEO_QA_CACHE = createModelQaCache(500);
function coerceSeoQaResult(r, versionHash, variant = "pre-apply") {
  const x = r && typeof r === "object" ? r : {};
  if (x.status === "not-run") return { status: "not-run", failures: Array.isArray(x.failures) ? x.failures : [], model: String(x.model || ""), at: String(x.at || (/* @__PURE__ */ new Date()).toISOString()), versionHash: String(x.versionHash || versionHash), promptVersion: SEO_FINAL_QA_PROMPT_VERSION, variant };
  const base = coerceModelQaResult(r);
  const bound = typeof x.versionHash === "string" && x.versionHash ? x.versionHash : versionHash;
  return __spreadProps(__spreadValues({}, base), { failures: base.failures, versionHash: bound, promptVersion: SEO_FINAL_QA_PROMPT_VERSION, variant: x.variant === "post-apply" ? "post-apply" : variant });
}
function seoStoredQaFor(stored, change, variant = "pre-apply") {
  if (!stored || typeof stored !== "object") return null;
  const s = stored;
  if (s.versionHash !== seoChangeVersionHash(change) || s.promptVersion !== SEO_FINAL_QA_PROMPT_VERSION || (s.variant || "pre-apply") !== variant) return null;
  return coerceSeoQaResult(stored, s.versionHash, variant);
}
function seoQaPassedFor(stored, change, variant = "pre-apply") {
  var _a;
  if (!seoChangeNeedsFinalQa(change.kind)) return true;
  return ((_a = seoStoredQaFor(stored, change, variant)) == null ? void 0 : _a.status) === "passed";
}

// src/pr-lane-merge.ts
var SEO_BOT_BRANCH_PREFIX = "seo-bot/";
var SEO_PR_QA_PROMPT_VERSION = "seo-pr-qa/v1";
var seoPrBodyMarker = (id, versionHash) => `<!-- seo-change id=${id} version=${versionHash} -->`;
var seoRevertPrBodyMarker = (id, versionHash) => `<!-- seo-change-revert id=${id} version=${versionHash} -->`;
var seoPrQaMarker = (headSha, verdict) => `<!-- seo-pr-qa head=${headSha} verdict=${verdict} -->`;
function unifiedish(e) {
  const a = e.before.split("\n");
  const b = e.after.split("\n");
  let start = 0;
  while (start < a.length && start < b.length && a[start] === b[start]) start++;
  let endA = a.length - 1;
  let endB = b.length - 1;
  while (endA >= start && endB >= start && a[endA] === b[endB]) {
    endA--;
    endB--;
  }
  const ctx = 3;
  const from = Math.max(0, start - ctx);
  const lines = [`--- a/${e.path}`, `+++ b/${e.path}`, `@@ line ${from + 1} @@`];
  for (let i = from; i < start; i++) lines.push(` ${a[i]}`);
  for (let i = start; i <= endA; i++) lines.push(`-${a[i]}`);
  for (let i = start; i <= endB; i++) lines.push(`+${b[i]}`);
  for (let i = endA + 1; i < Math.min(a.length, endA + 1 + ctx); i++) lines.push(` ${a[i]}`);
  return lines.join("\n").slice(0, 2e4);
}
function seoPrQaPrompt(input) {
  const c = input.change;
  const qa = seoStoredQaFor(input.storedQa, c);
  return [
    `You are the independent PR QA reviewer (${SEO_PR_QA_PROMPT_VERSION}) for an SEO bot pull request on ${input.repo}#${input.number}, head ${input.headSha}.`,
    `The approved change (version ${input.versionHash}): ${c.kind} "${c.field}" on ${c.url}.`,
    `Before: ${JSON.stringify(String(c.before).slice(0, 2e3))}`,
    `After: ${JSON.stringify(String(c.after).slice(0, 2e3))}`,
    `The pre-apply Gemini final QA on this version: ${qa ? `${qa.status} (${qa.model})` : "none"}.`,
    "",
    "The diff of the PR (every changed file):",
    ...input.files.map(unifiedish),
    "",
    "PASS only if the diff makes exactly this change and nothing else: the right file and field, the value written exactly as approved,",
    "valid syntax (TypeScript or JSON still parses), no other line touched, no secret, and nothing that would break the page render or the build.",
    'Answer ONLY with JSON: {"verdict":"PASS"|"FAIL","summary":"1-3 sentences","must_fix":["..."]}'
  ].join("\n");
}
function parseSeoPrQaAnswer(text3) {
  const j = modelQaJson(text3);
  if (!j) return null;
  const v = String(j.verdict || "").toUpperCase();
  if (v !== "PASS" && v !== "FAIL") return null;
  const mustFix = Array.isArray(j.must_fix) ? j.must_fix.map((x) => String(x).slice(0, 300)) : [];
  if (v === "PASS" && mustFix.length) return null;
  return { verdict: v, summary: String(j.summary || "").slice(0, 600), mustFix };
}
function seoGeminiPrQa(deps = {}) {
  return async (input) => {
    var _a, _b;
    const model = deps.model || SEO_FINAL_QA_MODEL;
    const at = ((_a = deps.now) != null ? _a : (() => /* @__PURE__ */ new Date()))().toISOString();
    const apiKey = geminiQaApiKey(deps.apiKey);
    if (!apiKey) return { status: "error", headSha: input.headSha, model, at, summary: "GEMINI_API_KEY is not set.", mustFix: [] };
    const ask = geminiGenerateCaller({ fetchImpl: deps.fetchImpl, apiKey, model, parts: [{ text: seoPrQaPrompt(input) }], timeoutMs: (_b = deps.timeoutMs) != null ? _b : 6e4, errorPrefix: "The PR QA could not run" });
    const r = await runModelQaTries(ask, parseSeoPrQaAnswer, { tries: 1 });
    if (!r.ok) return { status: "error", headSha: input.headSha, model, at, summary: r.reason, mustFix: [] };
    return { status: r.value.verdict === "PASS" ? "passed" : "failed", headSha: input.headSha, model, at, summary: r.value.summary, mustFix: r.value.mustFix };
  };
}
function seoGithubRestMerger(o) {
  var _a;
  const token = String(o.token || "");
  if (!token) throw new Error("seoGithubRestMerger: no token (SEO_PR_GITHUB_TOKEN).");
  const api = (o.apiBase || "https://api.github.com").replace(/\/$/, "");
  const f = (_a = o.fetch) != null ? _a : ((url, init) => fetch(url, init));
  let self = null;
  async function call(method, path, body, okStatuses = []) {
    const res = await f(`${api}${path}`, __spreadValues({
      method,
      headers: { Accept: "application/vnd.github+json", Authorization: `Bearer ${token}`, "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json", "User-Agent": "hskrg-seo-pr-lane" }
    }, body !== void 0 ? { body: JSON.stringify(body) } : {}));
    if (res.status === 401 || res.status === 403 || res.status === 429) throw new SeoGithubStopError(res.status, `${method} ${path.split("?")[0]}`);
    if (!res.ok && !okStatuses.includes(res.status)) throw new Error(`GitHub ${method} ${path.split("?")[0]} answered ${res.status}.`);
    return { status: res.status, json: await res.json().catch(() => null) };
  }
  return {
    async pullFiles(repo, number) {
      const r = await call("GET", `/repos/${repo}/pulls/${number}/files?per_page=100`);
      return (r.json || []).map((x) => x.filename);
    },
    async checksAt(repo, sha, required) {
      const status = (await call("GET", `/repos/${repo}/commits/${sha}/status?per_page=100`)).json;
      const list = Array.isArray(status == null ? void 0 : status.statuses) ? status.statuses : [];
      const names = (required || []).filter(Boolean);
      if (names.length) {
        const states = names.map((n) => {
          var _a2, _b;
          return (_b = (_a2 = list.find((x) => x.context === n)) == null ? void 0 : _a2.state) != null ? _b : "missing";
        });
        if (states.some((st) => st === "failure" || st === "error")) return "failure";
        if (states.every((st) => st === "success")) return "success";
        return "pending";
      }
      if (!list.length) return "none";
      if ((status == null ? void 0 : status.state) === "failure" || (status == null ? void 0 : status.state) === "error") return "failure";
      if ((status == null ? void 0 : status.state) !== "success") return "pending";
      return "success";
    },
    async comments(repo, number) {
      const r = await call("GET", `/repos/${repo}/issues/${number}/comments?per_page=100`);
      return (r.json || []).map((c) => {
        var _a2;
        return { author: String(((_a2 = c.user) == null ? void 0 : _a2.login) || ""), body: String(c.body || "") };
      });
    },
    async selfLogin() {
      self != null ? self : self = call("GET", "/user").then((r) => {
        var _a2;
        return String(((_a2 = r.json) == null ? void 0 : _a2.login) || "");
      });
      return self;
    },
    async comment(repo, number, body) {
      await call("POST", `/repos/${repo}/issues/${number}/comments`, { body });
    },
    async mergePullRequest(repo, number, m) {
      var _a2, _b, _c;
      const r = await call("PUT", `/repos/${repo}/pulls/${number}/merge`, { sha: m.sha, merge_method: "squash", commit_title: m.title }, [405, 409, 422]);
      const merged = r.status === 200 && Boolean((_a2 = r.json) == null ? void 0 : _a2.merged);
      return { merged, sha: merged ? ((_b = r.json) == null ? void 0 : _b.sha) || null : null, message: String(((_c = r.json) == null ? void 0 : _c.message) || r.status) };
    }
  };
}
function seoGithubMergerFromEnv(env, o = {}) {
  const token = env.SEO_PR_GITHUB_TOKEN;
  return token ? seoGithubRestMerger({ token, fetch: o.fetch }) : null;
}
async function seoBotPrIsOwnAndExact(row, pull, map, gh, merger, expectedBranch, kind = "change") {
  const vh = seoChangeVersionHash(row.change);
  let base;
  if (kind === "change") {
    if (row.state !== "pr_open" || !row.pr) return { ok: false, reason: `row is ${row.state}, not pr_open` };
    if (pull.number !== row.pr.number) return { ok: false, reason: `PR #${pull.number} is not the row's PR #${row.pr.number}` };
    if (row.pr.branch !== expectedBranch) return { ok: false, reason: `the row's branch ${row.pr.branch} is not the lane's ${expectedBranch}` };
    if (pull.headSha !== row.pr.headSha) return { ok: false, reason: `the head moved (${pull.headSha.slice(0, 12)}, the bot pushed ${row.pr.headSha.slice(0, 12)})` };
    base = row.pr.baseSha;
  } else {
    if (row.state !== "failed" || !row.revertPrUrl) return { ok: false, reason: `row is ${row.state} with no revert PR` };
    if (seoPrNumberOfUrl(row.revertPrUrl, map.repo) !== pull.number) return { ok: false, reason: `PR #${pull.number} is not the row's revert PR` };
    if (!pull.baseSha) return { ok: false, reason: "the revert PR has no base commit" };
    base = pull.baseSha;
  }
  if (!pull.headBranch.startsWith(SEO_BOT_BRANCH_PREFIX) || pull.headBranch !== expectedBranch) return { ok: false, reason: `head branch ${pull.headBranch} is not the lane's ${expectedBranch}` };
  const marker = kind === "change" ? seoPrBodyMarker(row.id, vh) : seoRevertPrBodyMarker(row.id, vh);
  if (typeof pull.body !== "string" || !pull.body.includes(marker)) return { ok: false, reason: "the PR body does not carry this change and version marker" };
  if (pull.state !== "open" || pull.merged) return { ok: false, reason: "the PR is not open" };
  const plan = await planSeoPrEdit(row.change, map, (p) => gh.readFile(map.repo, p, base), { revert: kind === "revert" });
  if (!plan.ok) return { ok: false, reason: `the ${kind === "revert" ? "revert " : ""}edit no longer plans on the PR base: ${plan.reason}` };
  const files = [...new Set(await merger.pullFiles(map.repo, pull.number))].sort();
  const want = plan.edits.map((e) => e.path).sort();
  if (JSON.stringify(files) !== JSON.stringify(want)) return { ok: false, reason: `the PR changes ${files.join(", ") || "nothing"}, the edit is ${want.join(", ")}` };
  for (const e of plan.edits) {
    const atHead = await gh.readFile(map.repo, e.path, pull.headSha);
    if (atHead !== e.after) return { ok: false, reason: `${e.path} at the head is not the planned ${kind === "revert" ? "revert " : ""}edit` };
  }
  return { ok: true, edits: plan.edits };
}
function seoPrNumberOfUrl(url, repo) {
  const want = `https://github.com/${repo}/pull/`;
  const u = String(url || "").trim();
  if (!u.startsWith(want)) return null;
  const n = u.slice(want.length);
  return /^\d+$/.test(n) ? Number(n) : null;
}
async function autoMergeSeoBotPr(o) {
  var _a;
  const { row, pull, map, gh, merger } = o;
  const kind = (_a = o.kind) != null ? _a : "change";
  if (!seoSiteWriteGate("seo pr lane: auto-merge", { env: o.env, log: o.log, undo: kind === "revert" })) return { action: "waiting", reason: "site writes paused" };
  const own = await seoBotPrIsOwnAndExact(row, pull, map, gh, merger, o.expectedBranch, kind);
  if (!own.ok) return { action: "refused", reason: own.reason };
  const checks = await merger.checksAt(map.repo, pull.headSha, map.requiredStatuses);
  if (checks === "pending" || checks === "none") return { action: "waiting", reason: `checks ${checks} at ${pull.headSha.slice(0, 12)}` };
  const vh = seoChangeVersionHash(row.change);
  const card = (why) => ({
    marker: `seo-pr-automerge${kind === "revert" ? "-revert" : ""}:${row.change.siteId}:${row.id}`,
    title: `SEO PR lane: ${pull.url} not merged (${why.slice(0, 80)})`,
    body: [`The lane's PR ${pull.url} for change ${row.id} (version ${vh.slice(0, 12)}) was not merged: ${why}.`, "No manual merge: fix the cause in code; the lane re-plans the change after the fix ships."].join("\n")
  });
  if (checks === "failure") return { action: "refused", reason: `checks failed at ${pull.headSha.slice(0, 12)}`, card: card("checks failed at the head") };
  const login = await merger.selfLogin();
  const recorded = login ? (await merger.comments(map.repo, pull.number)).filter((c) => c.author === login).map((c) => c.body) : [];
  const fail3 = recorded.some((b) => b.includes(seoPrQaMarker(pull.headSha, "FAIL")));
  if (fail3) return { action: "refused", reason: `Gemini PR QA failed at ${pull.headSha.slice(0, 12)}` };
  let qa;
  if (recorded.some((b) => b.includes(seoPrQaMarker(pull.headSha, "PASS")))) {
    qa = { status: "passed", headSha: pull.headSha, model: "recorded", at: "", summary: "recorded PASS at this head", mustFix: [] };
  } else {
    qa = await o.prQa({ repo: map.repo, number: pull.number, headSha: pull.headSha, change: row.change, versionHash: vh, files: own.edits, storedQa: row.qaResult });
    if (qa.headSha !== pull.headSha) return { action: "refused", reason: "the PR QA answered for another head" };
    if (qa.status === "error") return { action: "waiting", reason: `Gemini PR QA could not run: ${qa.summary}` };
    const verdict = qa.status === "passed" ? "PASS" : "FAIL";
    await merger.comment(
      map.repo,
      pull.number,
      [seoPrQaMarker(pull.headSha, verdict), `**Gemini QA ${verdict}** at \`${pull.headSha}\` (${qa.model}, ${SEO_PR_QA_PROMPT_VERSION}).`, qa.summary, ...qa.mustFix.map((m2) => `- must fix: ${m2}`)].filter(Boolean).join("\n\n")
    );
    if (qa.status !== "passed") return { action: "refused", reason: `Gemini PR QA failed: ${qa.summary}`, card: card(`Gemini PR QA failed at the head: ${qa.summary}`) };
  }
  assertSeoSiteWriteAllowed("seo pr lane: auto-merge", { env: o.env, undo: kind === "revert" });
  const m = await merger.mergePullRequest(map.repo, pull.number, { sha: pull.headSha, title: `SEO${kind === "revert" ? " revert" : ""}: ${row.change.kind} ${row.change.field} on ${row.change.url} (${vh.slice(0, 12)})` });
  if (!m.merged || !m.sha) return { action: "waiting", reason: `GitHub did not merge: ${m.message}` };
  return { action: "merged", mergeSha: m.sha, qa };
}

// src/pr-lane.ts
var SEO_PR_LANE_TARGET = { kind: "page", channel: "seo-pr-lane" };
var ok2 = (reason) => ({ pass: true, reason, measured: 0 });
var na2 = (reason) => ({ pass: true, notApplicable: true, reason: `Not applicable: ${reason}` });
var notMeasured2 = (reason) => ({ pass: true, skipped: true, missingFact: true, reason });
var bad = (reason, measured, limit) => ({ pass: false, reason, measured, limit, blocker: "source-material" });
function seoUrlKey(url, base) {
  try {
    const u = new URL(url, base);
    u.hash = "";
    if (u.pathname !== "/" && u.pathname.endsWith("/")) u.pathname = u.pathname.replace(/\/+$/, "");
    return u.toString();
  } catch (e) {
    return String(url || "");
  }
}
var LADDER = (id) => [
  { label: "Re-read the base and the live site (the facts may have moved)", directives: [{ kind: "publish", set: { recheck: true, check: id } }], blocker: "account-or-connection" },
  { label: "Re-plan the change on the current base and live content", directives: [{ kind: "text", set: { repair: "replan", check: id } }], blocker: "source-material" },
  { label: "File a system-fix card; the change re-plans after the fix ships, never by hand", directives: [{ kind: "text", set: { repair: "code", check: id, systemFix: true } }], blocker: "unknown" }
];
var NO_MANUAL2 = "No manual step: the change is held, a system-fix card is filed and the change re-plans after the fix ships.";
var seoRedirectValidCheck = {
  id: "seo.redirect-valid",
  version: 1,
  title: "Redirect target answers 200 (no chain, no loop, old URL out of the sitemap)",
  group: "Channel rules",
  appliesTo: { kinds: ["page"], channels: [SEO_PR_LANE_TARGET.channel] },
  required: true,
  requireFacts: true,
  run: ({ change, facts }) => {
    var _a, _b;
    if (change.kind !== "redirect") return na2("only a redirect.");
    const source = seoUrlKey(change.url);
    const target = seoUrlKey(String(change.after || "").trim(), change.url);
    if (!/^https?:\/\//.test(target)) return bad(`The redirect target "${change.after}" is not a URL.`, String(change.after), "absolute URL");
    if (target === source) return bad(`The redirect points ${source} at itself (a loop).`, "loop", "no loop");
    const existing = (_b = (_a = facts.edit) == null ? void 0 : _a.existingRedirects) != null ? _b : null;
    if (existing) {
      const base = change.url;
      const into = existing.find((r) => seoUrlKey(r.destination, base) === source);
      if (into) return bad(`${seoUrlKey(into.source, base)} already redirects to ${source}; adding ${source} -> ${target} makes a chain.`, "chain", "no chain");
      const outOf = existing.find((r) => seoUrlKey(r.source, base) === target);
      if (outOf) return bad(`The target ${target} is itself redirected to ${seoUrlKey(outOf.destination, base)} (a chain).`, "chain", "no chain");
    }
    const fetches = facts.fetches;
    const get = (u) => {
      var _a2, _b2;
      return fetches ? (_b2 = (_a2 = fetches[u]) != null ? _a2 : fetches[`${u}/`]) != null ? _b2 : null : null;
    };
    const first = get(target);
    if (!first) return notMeasured2(`${target} was not fetched.`);
    if (first.status >= 300 && first.status < 400) {
      const hops = [target];
      let cur = first;
      let at = target;
      while (cur && cur.status >= 300 && cur.status < 400 && cur.location && hops.length < 6) {
        at = seoUrlKey(cur.location, at);
        if (at === source || hops.includes(at)) return bad(`The target ${target} redirects back (${[...hops, at].join(" -> ")}): a loop.`, "loop", "no loop");
        hops.push(at);
        cur = get(at);
      }
      return bad(`The target ${target} answers ${first.status}${first.location ? ` to ${first.location}` : ""}: a redirect chain (${hops.join(" -> ")}).`, "chain", "no chain");
    }
    if (first.status !== 200) return bad(`The target ${target} answers ${first.status}.`, first.status, 200);
    if (!facts.sitemapUrls) return notMeasured2("the site's sitemap was not read.");
    if (facts.sitemapUrls.some((u) => seoUrlKey(u) === source)) return bad(`${source} is still in the sitemap; remove it before it is redirected.`, "in sitemap", "not in sitemap");
    return ok2(`${source} -> ${target}: the target answers 200, no chain, no loop, not in the sitemap.`);
  },
  howToPass: "The redirect target answers 200 itself, nothing chains through the old URL or the target, the target never leads back, and the old URL is not in the sitemap.",
  manualFix: NO_MANUAL2,
  ladder: LADDER("seo.redirect-valid")
};
var seoEditAppliesCheck = {
  id: "seo.edit-applies",
  version: 1,
  title: "The edit applies cleanly at the PR base",
  group: "Channel rules",
  appliesTo: { kinds: ["page"], channels: [SEO_PR_LANE_TARGET.channel] },
  required: true,
  requireFacts: true,
  run: ({ facts }) => {
    if (!facts.edit) return notMeasured2("the file at the PR base was not read.");
    if (!facts.edit.ok) return bad(facts.edit.reason, "does not apply", "applies cleanly");
    return ok2(facts.edit.summary);
  },
  howToPass: "The file at the PR base still holds exactly the value the change was planned on, in the place the edit map names.",
  manualFix: NO_MANUAL2,
  ladder: LADDER("seo.edit-applies")
};
var SEO_PR_LANE_CHECKS = [seoRedirectValidCheck, seoEditAppliesCheck];
var registry2 = null;
function seoPrLaneRegistry() {
  registry2 != null ? registry2 : registry2 = createPreflightRegistry(SEO_PR_LANE_CHECKS);
  return registry2;
}
async function runSeoPrLanePreflight(input, now) {
  const { record } = await runPreflightWithRetries({
    registry: seoPrLaneRegistry(),
    input,
    target: SEO_PR_LANE_TARGET,
    fingerprint: (i) => seoChangeVersionHash(i.change),
    requireFacts: true,
    now,
    cause: { desk: "seo", generator: { fn: "seo-pr-lane", pkg: "@hskrg/seo" }, inputs: (i) => ({ kind: i.change.kind, field: i.change.field, url: i.change.url }) }
  });
  return record;
}
async function fetchHops(fetchLive, url) {
  var _a;
  const out = {};
  let at = seoUrlKey(url);
  for (let i = 0; i < 5 && !out[at]; i++) {
    let r;
    try {
      r = await fetchLive(at);
    } catch (e) {
      break;
    }
    out[at] = { status: r.status, location: (_a = r.location) != null ? _a : null };
    if (!(r.status >= 300 && r.status < 400 && r.location)) break;
    at = seoUrlKey(r.location, at);
  }
  return out;
}
function seoPrLaneMayOpen(row) {
  if (row.lane !== "pr") return { ok: false, reason: `lane is ${row.lane || "unset"}, not pr` };
  if (row.state !== "approved") return { ok: false, reason: `state is ${row.state}, not approved` };
  const versionHash = seoChangeVersionHash(row.change);
  if (!row.approvedHash || row.approvedHash !== versionHash) return { ok: false, reason: `the approval is not for this version (${versionHash.slice(0, 12)})` };
  if (!seoPreflightPassedFor(row.preflightRecord, row.change, "apply")) return { ok: false, reason: "the apply preflight has not passed on this version" };
  if (!seoQaPassedFor(row.qaResult, row.change)) return { ok: false, reason: "Gemini final QA has not passed on this version" };
  return { ok: true, versionHash };
}
var seoPrBranch = (row, versionHash, revert = false) => `seo-bot/${revert ? "revert-" : ""}${String(row.id).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40)}-${versionHash.slice(0, 12)}`;
var BODY_MAX = 6e4;
function jsonBlock(v, max) {
  let s = JSON.stringify(v != null ? v : null, null, 2);
  if (s.length > max) s = `${s.slice(0, max)}
... (truncated)`;
  return `\`\`\`json
${s}
\`\`\``;
}
function recordLine(r) {
  var _a;
  if (!r) return "none";
  const failing = (((_a = r.attempts[r.attempts.length - 1]) == null ? void 0 : _a.failures) || []).map((f) => f.checkId);
  return `${r.status} (${(r.requiredPassed || []).length} required checks measured and passed${failing.length ? `; failing: ${failing.join(", ")}` : ""}), fingerprint \`${String(r.fingerprint).slice(0, 12)}\`, at ${r.at}`;
}
function seoPrBody(o) {
  const { row, versionHash, plan, prPreflight, qa } = o;
  const c = row.change;
  const head = [
    `<!-- seo-change id=${row.id} version=${versionHash} -->`,
    `## SEO change (bot PR, PLAT-1075 PR lane)`,
    ``,
    `- Change id: \`${row.id}\``,
    `- Version hash: \`${versionHash}\``,
    `- Site: \`${c.siteId}\` \xB7 URL: ${c.url}`,
    `- Change: ${c.kind} \`${c.field}\``,
    `- Edit: ${plan.summary}`,
    ``,
    `**Before:** ${"`"}${String(c.before).slice(0, 500)}${"`"}`,
    ``,
    `**After:** ${"`"}${String(c.after).slice(0, 500)}${"`"}`,
    ``,
    `### Merge rule`,
    `The lane merges this PR itself only while it is exactly this edit at the head the bot pushed, its checks are green and Gemini PR QA passed at that head (sha-pinned squash). It never merges any other PR. After the merge the lane waits for the site's deploy of the merge commit, then re-fetches the live page (+10m, +1h, +6h). If it is still not live at +6h the lane opens a revert PR and files a card.`,
    ``,
    `### Preflight`,
    `- Apply stage (shared SEO registry): ${recordLine(row.preflightRecord)}`,
    `- PR lane (seo.redirect-valid, seo.edit-applies): ${recordLine(prPreflight)}`,
    ``,
    `### Gemini final QA`,
    qa ? `- ${qa.status} \xB7 model ${qa.model} \xB7 ${qa.promptVersion} \xB7 version \`${String(qa.versionHash).slice(0, 12)}\` \xB7 at ${qa.at}${qa.failures.length ? ` \xB7 failures: ${qa.failures.map((f) => `${f.check}: ${f.reason}`).join("; ")}` : ""}` : "- none",
    ``
  ].join("\n");
  const room = Math.max(2e3, BODY_MAX - head.length - 600);
  return [
    head,
    `<details><summary>Preflight record (apply stage)</summary>

${jsonBlock(row.preflightRecord, Math.floor(room * 0.45))}

</details>`,
    `<details><summary>Preflight record (PR lane)</summary>

${jsonBlock(prPreflight, Math.floor(room * 0.3))}

</details>`,
    `<details><summary>Gemini QA result</summary>

${jsonBlock(qa, Math.floor(room * 0.2))}

</details>`,
    ``
  ].join("\n");
}
function cardFor(row, versionHash, kind, title, lines) {
  return { marker: `seo-pr-${kind}:${row.change.siteId}:${row.id}`, title, body: lines.join("\n"), changeId: row.id, versionHash };
}
async function writeBranchAndPr(gh, map, branch, baseSha, plan, title, body, message) {
  const existing = await gh.findPullRequest(map.repo, branch);
  if (existing) return existing;
  if (!await gh.branchSha(map.repo, branch)) await gh.createBranch(map.repo, branch, baseSha);
  for (const e of plan.edits) await gh.writeFile(map.repo, { branch, path: e.path, content: e.after, message });
  return gh.openPullRequest(map.repo, { title, head: branch, base: map.baseBranch || "main", body });
}
async function openSeoChangePr(io, row) {
  var _a, _b;
  const may = seoPrLaneMayOpen(row);
  if (!may.ok) return { id: row.id, action: "skipped", reason: may.reason };
  const versionHash = may.versionHash;
  if (!seoSiteWriteGate("seo pr lane: open PR", { env: io.env, log: io.log })) return { id: row.id, action: "paused", reason: "site writes paused" };
  const map = io.editMap(row.change.siteId);
  if (!map) {
    const r = await io.fileCard(cardFor(row, versionHash, "edit-map", `SEO PR lane: no edit map for ${row.change.siteId}`, [`Change ${row.id} (${row.change.kind} on ${row.change.url}) is held: the site has no PR-lane edit map.`, NO_MANUAL2]));
    return { id: row.id, action: "skipped", reason: "no edit map", cards: r === "filed" ? 1 : 0 };
  }
  const gh = io.github;
  if (!gh) return { id: row.id, action: "skipped", reason: "no GitHub client (SEO_PR_GITHUB_TOKEN not set)" };
  assertSeoSiteWriteAllowed("seo pr lane: open PR", { env: io.env });
  const base = map.baseBranch || "main";
  const baseSha = await gh.branchSha(map.repo, base);
  if (!baseSha) return { id: row.id, action: "error", reason: `${map.repo} has no ${base} branch` };
  const edit = await planSeoPrEdit(row.change, map, (p) => gh.readFile(map.repo, p, baseSha));
  const facts = { edit };
  if (row.change.kind === "redirect") {
    facts.fetches = await fetchHops(io.fetchLive, seoUrlKey(String(row.change.after).trim(), row.change.url));
    facts.sitemapUrls = await io.sitemapUrls(row.change.siteId).catch(() => null);
  }
  const record = await runSeoPrLanePreflight({ change: row.change, facts }, io.now);
  if (record.status !== "passed" || !edit.ok) {
    const failures = (_b = (_a = record.attempts[record.attempts.length - 1]) == null ? void 0 : _a.failures) != null ? _b : [];
    let cards = 0;
    for (const c of seoSystemFixCards(row.change, failures)) {
      const r = await io.fileCard({ marker: c.marker, title: c.title, body: c.body, changeId: row.id, versionHash });
      if (r === "filed") cards++;
    }
    await io.transition(row, "preflight_failed", { prPreflightRecord: record, note: failures.map((f) => `${f.checkId}: ${f.reason}`).join("; ") });
    return { id: row.id, action: "preflight_failed", reason: failures.map((f) => f.checkId).join(", ") || (edit.ok ? "preflight" : edit.reason), cards };
  }
  const branch = seoPrBranch(row, versionHash);
  const path = seoPrPath(row.change.url) || row.change.url;
  const title = `SEO: ${row.change.kind} ${row.change.field} on ${path} (${versionHash.slice(0, 12)})`;
  const body = seoPrBody({ row, versionHash, plan: edit, prPreflight: record, qa: seoStoredQaFor(row.qaResult, row.change) });
  const pull = await writeBranchAndPr(gh, map, branch, baseSha, edit, title, body, `${title}

seo-change ${row.id} version ${versionHash}`);
  if (pull.state !== "open" && !pull.merged) return { id: row.id, action: "skipped", reason: `the PR on ${branch} is closed`, prUrl: pull.url };
  const moved = await io.transition(row, "pr_open", { pr: { url: pull.url, number: pull.number, branch, headSha: pull.headSha, baseSha }, prPreflightRecord: record });
  return { id: row.id, action: moved ? "pr_open" : "skipped", reason: moved ? void 0 : "the row moved", prUrl: pull.url };
}
var decodeEntities2 = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d2) => String.fromCodePoint(Number(d2))).replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, "\xA0").replace(/&amp;/g, "&");
function attrs(tag) {
  var _a, _b, _c;
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) out[m[1].toLowerCase()] = decodeEntities2((_c = (_b = (_a = m[2]) != null ? _a : m[3]) != null ? _b : m[4]) != null ? _c : "");
  return out;
}
function seoLiveHead(html) {
  var _a, _b;
  const h = String(html || "");
  const t = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(h);
  let description = null;
  let canonical = null;
  for (const m of h.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if ((a.name || "").toLowerCase() === "description" && description === null) description = (_a = a.content) != null ? _a : "";
  }
  for (const m of h.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if ((a.rel || "").toLowerCase().split(/\s+/).includes("canonical") && canonical === null) canonical = (_b = a.href) != null ? _b : "";
  }
  const jsonLd = [];
  for (const m of h.matchAll(/<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      jsonLd.push(JSON.parse(m[1]));
    } catch (e) {
    }
  }
  return { title: t ? decodeEntities2(t[1]).trim() : null, description: description === null ? null : description.trim(), canonical, jsonLd };
}
async function verifySeoChangeLive(change, fetchLive) {
  var _a, _b, _c;
  const want = String((_a = change.after) != null ? _a : "").trim();
  if (change.kind === "redirect") {
    const target = seoUrlKey(want, change.url);
    const r2 = await fetchLive(change.url);
    if (r2.status !== 301) return { ok: false, detail: `${change.url} answers ${r2.status}, not 301.` };
    const loc = r2.location ? seoUrlKey(r2.location, change.url) : "";
    if (loc !== target) return { ok: false, detail: `${change.url} redirects to ${loc || "(no Location)"}, not ${target}.` };
    const t = await fetchLive(target);
    if (t.status !== 200) return { ok: false, detail: `The target ${target} answers ${t.status}${t.location ? ` to ${t.location}` : ""} (chain or broken).` };
    return { ok: true, detail: `${change.url} 301 -> ${target} (200).` };
  }
  const r = await fetchLive(change.url);
  if (r.status !== 200) return { ok: false, detail: `${change.url} answers ${r.status}.` };
  if (change.kind === "code_change") return { ok: true, detail: `${change.url} answers 200 after the deploy.` };
  const head = seoLiveHead(r.html || "");
  if (change.kind === "canonical") {
    const got = head.canonical ? seoUrlKey(head.canonical, change.url) : null;
    return got === seoUrlKey(want, change.url) ? { ok: true, detail: `canonical is ${got}.` } : { ok: false, detail: `canonical is ${got != null ? got : "(none)"}, not ${want}.` };
  }
  if (change.kind === "schema") {
    let wantJson;
    try {
      wantJson = seoCanonJson(JSON.parse(want));
    } catch (e) {
      return { ok: false, detail: "the change schema is not JSON." };
    }
    return head.jsonLd.some((j) => seoCanonJson(j) === wantJson) ? { ok: true, detail: "the JSON-LD is live." } : { ok: false, detail: `none of the ${head.jsonLd.length} JSON-LD blocks matches.` };
  }
  if (change.kind === "meta" && /^(title|meta_title|seo_title)$/i.test(change.field)) return head.title === want ? { ok: true, detail: `title is "${want}".` } : { ok: false, detail: `title is "${(_b = head.title) != null ? _b : "(none)"}", not "${want}".` };
  if (change.kind === "h1") {
    const h1s = [...String(r.html || "").matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decodeEntities2(m[1].replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim());
    return h1s.length === 1 && h1s[0] === want ? { ok: true, detail: `the H1 is "${want}".` } : { ok: false, detail: `the page has ${h1s.length} H1(s)${h1s.length ? ` ("${h1s[0]}")` : ""}, not one "${want}".` };
  }
  if (change.kind === "meta" && /description/i.test(change.field))
    return head.description === want ? { ok: true, detail: "meta description matches." } : { ok: false, detail: `meta description is "${(_c = head.description) != null ? _c : "(none)"}", not "${want}".` };
  return { ok: false, detail: `the PR lane cannot verify ${change.kind} ${change.field}.` };
}
var SEO_PR_VERIFY_SCHEDULE_MS = [10 * 6e4, 60 * 6e4, 6 * 60 * 6e4];
async function openRevert(io, row, versionHash, attempts) {
  var _a, _b, _c, _d, _e, _f;
  assertSeoSiteWriteAllowed("seo pr lane: revert PR", { env: io.env, undo: true });
  const map = io.editMap(row.change.siteId);
  const gh = io.github;
  let revertUrl = null;
  let why = "";
  if (!map || !gh) why = !map ? "no edit map" : "no GitHub client";
  else {
    const base = map.baseBranch || "main";
    const baseSha = await gh.branchSha(map.repo, base);
    const plan = baseSha ? await planSeoPrEdit(row.change, map, (p) => gh.readFile(map.repo, p, baseSha), { revert: true }) : { ok: false, reason: `no ${base} branch` };
    if (!plan.ok || !baseSha) why = plan.ok ? "no base" : plan.reason;
    else {
      const path = seoPrPath(row.change.url) || row.change.url;
      const title = `SEO revert: ${row.change.kind} ${row.change.field} on ${path} (${versionHash.slice(0, 12)})`;
      const body = [
        `<!-- seo-change-revert id=${row.id} version=${versionHash} -->`,
        `## SEO revert (bot PR, PLAT-1075 PR lane)`,
        ``,
        `- Change id: \`${row.id}\``,
        `- Version hash: \`${versionHash}\``,
        `- Original PR: ${(_b = (_a = row.pr) == null ? void 0 : _a.url) != null ? _b : "(none)"} \xB7 merge commit \`${(_c = row.mergeSha) != null ? _c : ""}\``,
        `- Edit: ${plan.summary}`,
        ``,
        `The live site still did not show the change at +10m, +1h and +6h after the deploy:`,
        ...attempts.map((a) => `- attempt ${a.n} at ${a.at}: ${a.detail}`),
        ``,
        `### Merge rule`,
        `The lane merges this revert itself only while it is exactly the planned revert at its head, its checks are green and Gemini PR QA passed at that head (sha-pinned squash). It never merges any other PR.`,
        ``
      ].join("\n");
      const pull = await writeBranchAndPr(gh, map, seoPrBranch(row, versionHash, true), baseSha, plan, title, body, `${title}

seo-change ${row.id} version ${versionHash}`);
      revertUrl = pull.url;
    }
  }
  const card = cardFor(row, versionHash, "verify", `SEO PR lane: ${row.change.kind} on ${row.change.url} not live 6h after deploy`, [
    `Change ${row.id} (version ${versionHash.slice(0, 12)}) merged in ${(_e = (_d = row.pr) == null ? void 0 : _d.url) != null ? _e : "(no PR)"} and deployed at ${(_f = row.deployedAt) != null ? _f : "?"}, but the live page does not show it.`,
    ...attempts.map((a) => `- attempt ${a.n} at ${a.at}: ${a.detail}`),
    revertUrl ? `Revert PR: ${revertUrl} (Claude QA, then Gemini PR QA, then merge).` : `No revert PR: ${why}.`,
    NO_MANUAL2
  ]);
  const filed = await io.fileCard(card);
  await io.transition(row, "failed", { verifyAttempts: attempts, revertPrUrl: revertUrl, note: `not live after +6h${revertUrl ? `; revert ${revertUrl}` : `; ${why}`}` });
  return { id: row.id, action: "reverted", revertPrUrl: revertUrl != null ? revertUrl : void 0, reason: revertUrl ? void 0 : why, cards: filed === "filed" ? 1 : 0 };
}
async function advanceSeoChangePr(io, row) {
  var _a, _b, _c;
  if (row.lane !== "pr") return { id: row.id, action: "skipped", reason: "not a pr lane row" };
  const now = ((_a = io.now) != null ? _a : (() => /* @__PURE__ */ new Date()))();
  const versionHash = seoChangeVersionHash(row.change);
  const map = io.editMap(row.change.siteId);
  const gh = io.github;
  if (row.state === "pr_open" || row.state === "merged") {
    if (!map || !gh) return { id: row.id, action: "skipped", reason: !map ? "no edit map" : "no GitHub client" };
  }
  if (row.state === "pr_open") {
    if (!row.pr) return { id: row.id, action: "error", reason: "pr_open with no PR stored" };
    const pull = await gh.getPullRequest(map.repo, row.pr.number);
    if (pull.merged && pull.mergeSha) {
      if (!seoPrLaneMayMove("pr_open", "merged")) return { id: row.id, action: "error" };
      await io.transition(row, "merged", { mergeSha: pull.mergeSha, mergedAt: now.toISOString(), pr: __spreadProps(__spreadValues({}, row.pr), { headSha: pull.headSha }) });
      return { id: row.id, action: "merged", prUrl: pull.url };
    }
    if (pull.state === "closed") {
      await io.transition(row, "failed", { note: `PR ${pull.url} closed without merge` });
      return { id: row.id, action: "pr_closed", prUrl: pull.url };
    }
    if (io.merger && io.prQa) {
      const am = await autoMergeSeoBotPr({ row: __spreadProps(__spreadValues({}, row), { pr: row.pr }), pull, map, gh, merger: io.merger, prQa: io.prQa, expectedBranch: seoPrBranch(row, versionHash), env: io.env, log: io.log });
      if (am.action === "merged") {
        await io.transition(row, "merged", { mergeSha: am.mergeSha, mergedAt: now.toISOString(), pr: __spreadProps(__spreadValues({}, row.pr), { headSha: pull.headSha }), note: `auto-merged at ${pull.headSha.slice(0, 12)} after Gemini PR QA PASS and green checks` });
        return { id: row.id, action: "merged", prUrl: pull.url, reason: "auto-merged" };
      }
      let cards = 0;
      if (am.action === "refused" && am.card) cards = await io.fileCard(__spreadProps(__spreadValues({}, am.card), { changeId: row.id, versionHash })) === "filed" ? 1 : 0;
      return __spreadValues({ id: row.id, action: am.action === "refused" ? "merge_refused" : "waiting", reason: am.reason, prUrl: pull.url }, cards ? { cards } : {});
    }
    return { id: row.id, action: "waiting", reason: "PR open (Claude QA, then Gemini PR QA, then merge)", prUrl: pull.url };
  }
  if (row.state === "merged") {
    if (!row.mergeSha) return { id: row.id, action: "error", reason: "merged with no merge sha" };
    const st = await gh.deployState(map.repo, row.mergeSha, map.deployEnvironment || "Production");
    if (st === "success") {
      await io.transition(row, "deployed", { deployedAt: now.toISOString() });
      return { id: row.id, action: "deployed" };
    }
    if (st === "failure") {
      const r = await io.fileCard(
        cardFor(row, versionHash, "deploy", `SEO PR lane: deploy failed for ${row.mergeSha.slice(0, 12)} (${row.change.siteId})`, [
          `Change ${row.id} merged in ${(_c = (_b = row.pr) == null ? void 0 : _b.url) != null ? _c : "(no PR)"} as ${row.mergeSha}; the ${map.deployEnvironment || "Production"} deploy of that commit failed.`,
          "The change stays merged and is verified once a deploy of the merge commit succeeds.",
          NO_MANUAL2
        ])
      );
      return { id: row.id, action: "deploy_failed", cards: r === "filed" ? 1 : 0 };
    }
    return { id: row.id, action: "waiting", reason: `deploy ${st}` };
  }
  if (row.state === "failed") {
    const number = map ? seoPrNumberOfUrl(row.revertPrUrl, map.repo) : null;
    if (!number || !map || !gh) return { id: row.id, action: "skipped", reason: "no revert PR to follow" };
    const pull = await gh.getPullRequest(map.repo, number);
    if (pull.merged) {
      await io.transition(row, "undone", { note: `revert ${pull.url} merged${pull.mergeSha ? ` as ${pull.mergeSha.slice(0, 12)}` : ""}` });
      return { id: row.id, action: "revert_merged", revertPrUrl: pull.url };
    }
    if (pull.state !== "open" || !io.merger || !io.prQa) return { id: row.id, action: "waiting", reason: `revert PR ${pull.state}`, revertPrUrl: pull.url };
    const am = await autoMergeSeoBotPr({ row, pull, map, gh, merger: io.merger, prQa: io.prQa, expectedBranch: seoPrBranch(row, versionHash, true), kind: "revert", env: io.env, log: io.log });
    if (am.action === "merged") {
      await io.transition(row, "undone", { note: `revert ${pull.url} auto-merged at ${pull.headSha.slice(0, 12)} after Gemini PR QA PASS and green checks` });
      return { id: row.id, action: "revert_merged", revertPrUrl: pull.url, reason: "auto-merged" };
    }
    let cards = 0;
    if (am.action === "refused" && am.card) cards = await io.fileCard(__spreadProps(__spreadValues({}, am.card), { changeId: row.id, versionHash })) === "filed" ? 1 : 0;
    return __spreadValues({ id: row.id, action: am.action === "refused" ? "merge_refused" : "waiting", reason: am.reason, revertPrUrl: pull.url }, cards ? { cards } : {});
  }
  if (row.state === "deployed") {
    const deployedAt = row.deployedAt ? Date.parse(row.deployedAt) : NaN;
    if (!Number.isFinite(deployedAt)) return { id: row.id, action: "error", reason: "deployed with no deployedAt" };
    const attempts = [...row.verifyAttempts || []];
    const n = attempts.length;
    if (n >= SEO_PR_VERIFY_SCHEDULE_MS.length) return openRevert(io, row, versionHash, attempts);
    if (now.getTime() < deployedAt + SEO_PR_VERIFY_SCHEDULE_MS[n]) return { id: row.id, action: "waiting", reason: `verify ${n + 1} due at ${new Date(deployedAt + SEO_PR_VERIFY_SCHEDULE_MS[n]).toISOString()}` };
    let v;
    try {
      v = await verifySeoChangeLive(row.change, io.fetchLive);
    } catch (e) {
      v = { ok: false, detail: `live fetch failed: ${e instanceof Error ? e.message : String(e)}`.slice(0, 300) };
    }
    attempts.push({ n: n + 1, at: now.toISOString(), ok: v.ok, detail: v.detail });
    if (v.ok) {
      await io.transition(row, "verified", { verifyAttempts: attempts });
      return { id: row.id, action: "verified" };
    }
    if (attempts.length >= SEO_PR_VERIFY_SCHEDULE_MS.length) return openRevert(io, row, versionHash, attempts);
    await io.transition(row, "deployed", { verifyAttempts: attempts });
    return { id: row.id, action: "verify_retry", reason: v.detail };
  }
  return { id: row.id, action: "skipped", reason: `state ${row.state}` };
}
async function runSeoPrLaneTick(io0, rows) {
  if (!seoProductionGate("seo pr lane", { env: io0.env, log: io0.log })) return { ran: false, outcomes: [] };
  const outcomes = [];
  let modelStopped;
  const prQa0 = io0.prQa;
  const io = prQa0 ? __spreadProps(__spreadValues({}, io0), {
    prQa: async (input) => {
      if (modelStopped) return { status: "error", headSha: input.headSha, model: "", at: "", summary: `not asked: ${modelStopped}`, mustFix: [] };
      const r = await prQa0(input);
      if (r.status === "error") modelStopped = `Gemini PR QA error on #${input.number}: ${r.summary}`.slice(0, 300);
      return r;
    }
  }) : io0;
  const done = (r) => modelStopped ? __spreadProps(__spreadValues({}, r), { modelStopped }) : r;
  for (const row of rows) {
    if (row.lane !== "pr") continue;
    try {
      if (row.state === "approved") outcomes.push(await openSeoChangePr(io, row));
      else if (row.state === "pr_open" || row.state === "merged" || row.state === "deployed") outcomes.push(await advanceSeoChangePr(io, row));
      else if (row.state === "failed" && row.revertPrUrl) outcomes.push(await advanceSeoChangePr(io, row));
    } catch (e) {
      if (isSeoGithubStopError(e)) {
        outcomes.push({ id: row.id, action: "error", reason: e.message });
        return done({ ran: true, outcomes, stopped: e.message });
      }
      outcomes.push({ id: row.id, action: "error", reason: (e instanceof Error ? e.message : String(e)).slice(0, 300) });
    }
  }
  return done({ ran: true, outcomes });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  SEO_BOT_BRANCH_PREFIX,
  SEO_CHANGE_STATES,
  SEO_PR_GITHUB_TOKEN_ENV,
  SEO_PR_LANE_CHECKS,
  SEO_PR_LANE_MIGRATION_FILE,
  SEO_PR_LANE_STATES,
  SEO_PR_LANE_TARGET,
  SEO_PR_LANE_TRANSITIONS,
  SEO_PR_QA_PROMPT_VERSION,
  SEO_PR_VERIFY_SCHEDULE_MS,
  SeoGithubStopError,
  advanceSeoChangePr,
  autoMergeSeoBotPr,
  isSeoChangeState,
  isSeoGithubStopError,
  openSeoChangePr,
  parseSeoPrQaAnswer,
  planSeoPrEdit,
  runSeoPrLanePreflight,
  runSeoPrLaneTick,
  seoBotPrIsOwnAndExact,
  seoCanonJson,
  seoChangesPrLaneMigrationSql,
  seoEditAppliesCheck,
  seoGeminiPrQa,
  seoGithubClientFromEnv,
  seoGithubMergerFromEnv,
  seoGithubRestClient,
  seoGithubRestMerger,
  seoLiteralRedirects,
  seoLiveHead,
  seoPrBody,
  seoPrBodyMarker,
  seoPrBranch,
  seoPrEditMapProblems,
  seoPrField,
  seoPrLaneMayMove,
  seoPrLaneMayOpen,
  seoPrLaneRegistry,
  seoPrNumberOfUrl,
  seoPrPath,
  seoPrQaMarker,
  seoPrQaPrompt,
  seoRedirectValidCheck,
  seoRevertPrBodyMarker,
  seoUrlKey,
  verifySeoChangeLive
});
