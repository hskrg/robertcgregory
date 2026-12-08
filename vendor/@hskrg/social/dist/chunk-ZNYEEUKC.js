import {
  __spreadProps,
  __spreadValues
} from "./chunk-ORMEWXMH.js";

// src/video-shake-policy.ts
var VIDEO_SHAKE_MAX_PX = 0.5;
function videoShakeMessage(shake) {
  return `Video looks shaky (frame jitter ${shake.score.toFixed(2)} px, limit ${VIDEO_SHAKE_MAX_PX}). Generate the video again.`;
}
function videoShakeFor(aiMeta, videoUrl) {
  const raw = aiMeta && typeof aiMeta === "object" ? aiMeta.videoShake : null;
  if (!raw || typeof raw !== "object") return null;
  const s = raw;
  if (typeof s.score !== "number" || !Number.isFinite(s.score)) return null;
  const url = String(videoUrl || "").trim();
  if (!url || String(s.videoUrl || "") !== url) return null;
  return {
    method: "frame-shift-v1",
    score: s.score,
    p95: typeof s.p95 === "number" ? s.p95 : s.score,
    pairs: typeof s.pairs === "number" ? s.pairs : 0,
    shaky: s.score > VIDEO_SHAKE_MAX_PX,
    at: typeof s.at === "string" ? s.at : void 0,
    videoUrl: url
  };
}
var VIDEO_FILE_BOUND_STAMPS = [["videoShake", "videoUrl"], ["sourceTypeVideoUrl"]];
function rebindVideoFileStamps(aiMeta, fromUrls, toUrl) {
  const out = __spreadValues({}, aiMeta || {});
  const from = new Set(fromUrls.map((u) => String(u || "").trim()).filter(Boolean));
  for (const path of VIDEO_FILE_BOUND_STAMPS) {
    if (path.length === 1) {
      if (from.has(String(out[path[0]] || ""))) out[path[0]] = toUrl;
      continue;
    }
    const parent = out[path[0]];
    if (parent && typeof parent === "object" && from.has(String(parent[path[1]] || ""))) out[path[0]] = __spreadProps(__spreadValues({}, parent), { [path[1]]: toUrl });
  }
  return out;
}
function rebindVideoFileStampsSql(meta, oldUrlSql, fromParam, toParam) {
  let expr = meta;
  for (const path of VIDEO_FILE_BOUND_STAMPS) {
    const p = `'{${path.join(",")}}'`;
    const read = path.length === 1 ? `(${expr})->>'${path[0]}'` : `(${expr})->'${path[0]}'->>'${path[1]}'`;
    expr = `(case when coalesce(${read}, '') <> '' and ${read} in (${oldUrlSql}, ${fromParam}) then jsonb_set(${expr}, ${p}, to_jsonb(${toParam}::text)) else ${expr} end)`;
  }
  return expr;
}

export {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage,
  videoShakeFor,
  VIDEO_FILE_BOUND_STAMPS,
  rebindVideoFileStamps,
  rebindVideoFileStampsSql
};
