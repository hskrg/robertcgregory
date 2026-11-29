// src/ai/spend-cap.ts
import { createRequire } from "module";
import path from "path";
var DEFAULT_USD = 50;
var IMAGE_USD = 0.04;
var TEXT_USD = 0.01;
var ELEVENLABS_USD_PER_CHAR = 3e-4;
var memory = /* @__PURE__ */ new Map();
var poolPromise = null;
var tableReady = null;
function capFor(provider) {
  const env = provider === "elevenlabs" ? process.env.SOCIAL_ELEVENLABS_MONTHLY_USD_CAP : process.env.SOCIAL_OPENAI_MONTHLY_USD_CAP;
  const raw = Number(env);
  if (!Number.isFinite(raw) || raw < 0) return DEFAULT_USD;
  return raw;
}
function monthKey() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
}
function withDatabase() {
  if (process.env.SOCIAL_SPEND_LEDGER === "memory") return false;
  return process.env.NODE_ENV === "production";
}
async function databasePool() {
  var _a;
  if (!((_a = process.env.DATABASE_URL) == null ? void 0 : _a.trim())) return null;
  if (!poolPromise) {
    poolPromise = Promise.resolve().then(() => {
      var _a2;
      const req = createRequire(path.join(process.cwd(), "package.json"));
      const mod = req("pg");
      return new mod.Pool({
        connectionString: process.env.DATABASE_URL,
        max: 2,
        ssl: ((_a2 = process.env.DATABASE_URL) == null ? void 0 : _a2.includes("localhost")) ? void 0 : { rejectUnauthorized: false }
      });
    }).catch(() => null);
  }
  return poolPromise;
}
async function ensureTable(pool) {
  if (!tableReady) {
    tableReady = pool.query(
      `create table if not exists hskrg_provider_spend (
           month text not null,
           provider text not null,
           usd double precision not null default 0,
           primary key (month, provider)
         )`
    ).then(() => void 0);
  }
  await tableReady;
}
async function reserveDatabase(provider, usd, cap) {
  const pool = await databasePool();
  if (!pool) throw new Error("Monthly spend tracking is not configured.");
  await ensureTable(pool);
  await pool.query(
    `insert into hskrg_provider_spend (month, provider, usd) values ($1, $2, 0)
     on conflict (month, provider) do nothing`,
    [monthKey(), provider]
  );
  const updated = await pool.query(
    `update hskrg_provider_spend
        set usd = usd + $3
      where month = $1 and provider = $2 and usd + $3 <= $4`,
    [monthKey(), provider, usd, cap]
  );
  return (updated.rowCount || 0) > 0;
}
function reserveMemory(provider, usd, cap) {
  const key = `${monthKey()}:${provider}`;
  const used = memory.get(key) || 0;
  if (used + usd > cap) return false;
  memory.set(key, used + usd);
  return true;
}
async function assertProviderSpend(provider, usd) {
  const amount = Number.isFinite(usd) && usd > 0 ? usd : 0;
  if (amount <= 0) return;
  const cap = capFor(provider);
  const allowed = withDatabase() ? await reserveDatabase(provider, amount, cap) : reserveMemory(provider, amount, cap);
  if (!allowed) throw new Error("This workspace is over its monthly generation cap.");
}
function openAiImageEstimateUsd() {
  return IMAGE_USD;
}
function openAiTextEstimateUsd() {
  return TEXT_USD;
}
function elevenLabsEstimateUsd(chars) {
  const n = Number.isFinite(chars) && chars > 0 ? chars : 0;
  return Math.max(0.01, Math.round(n * ELEVENLABS_USD_PER_CHAR * 1e4) / 1e4);
}

export {
  ELEVENLABS_USD_PER_CHAR,
  assertProviderSpend,
  openAiImageEstimateUsd,
  openAiTextEstimateUsd,
  elevenLabsEstimateUsd
};
