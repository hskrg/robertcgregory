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

export {
  VIDEO_SHAKE_MAX_PX,
  videoShakeMessage,
  videoShakeFor
};
