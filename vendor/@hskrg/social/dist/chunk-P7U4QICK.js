import {
  assertSocialProductionEnabled
} from "./chunk-NSZIHZGR.js";
import {
  assertProviderSpend,
  openAiTextEstimateUsd
} from "./chunk-OFA4A62T.js";
import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/ai/openai.ts
var OPENAI = "https://api.openai.com/v1";
var AI_TIMEOUT_MS = 45e3;
var AI_IMAGE_TIMEOUT_MS = 9e4;
function aiFetch(cfg) {
  if (cfg.fetch) return cfg.fetch;
  return (input, init) => {
    var _a;
    return fetch(input, __spreadProps(__spreadValues({}, init), { signal: (_a = init == null ? void 0 : init.signal) != null ? _a : AbortSignal.timeout(AI_TIMEOUT_MS) }));
  };
}
function visionModel(cfg) {
  var _a;
  return ((_a = cfg.visionModel) == null ? void 0 : _a.trim()) || "gpt-4o-mini";
}
async function chatJson(cfg, body) {
  var _a, _b, _c;
  assertSocialProductionEnabled("chatJson");
  await assertProviderSpend("openai-text", openAiTextEstimateUsd());
  const res = await aiFetch(cfg)(`${OPENAI}/chat/completions`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.openaiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(__spreadProps(__spreadValues({}, body), { response_format: { type: "json_object" } }))
  }).catch(() => null);
  if (!(res == null ? void 0 : res.ok)) return null;
  const json = await res.json().catch(() => ({}));
  try {
    return JSON.parse(((_c = (_b = (_a = json.choices) == null ? void 0 : _a[0]) == null ? void 0 : _b.message) == null ? void 0 : _c.content) || "{}");
  } catch (e) {
    return null;
  }
}

export {
  OPENAI,
  AI_TIMEOUT_MS,
  AI_IMAGE_TIMEOUT_MS,
  aiFetch,
  visionModel,
  chatJson
};
