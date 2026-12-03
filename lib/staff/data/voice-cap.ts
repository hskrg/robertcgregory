/**
 * PLAT-861 soft voice caps on the RCG Social desk. RCG's Shorts render on hskrg.com (product rcg,
 * workspace rob-referrals); this reads this month's voice characters vs the cap from the platform's
 * GET /api/staff/social/tts/cap, and Rob's "Approve over cap" posts to it with the owner's verified
 * email (the platform accepts only Rob's identities).
 */
import type { StaffVoiceCap } from '@hskrg/social-staff'

type Env = Record<string, string | undefined>

export const RCG_TTS_PRODUCT = 'rcg'
export const RCG_TTS_WORKSPACE = 'rob-referrals'

function platformOrigin(env: Env): string {
  return (env.HSKRG_PLATFORM_ORIGIN || 'https://platform.hskrg.com').trim().replace(/\/$/, '')
}

function ttsSecret(env: Env): string {
  return (env.HSKRG_TTS_SECRET || env.HSKRG_GBP_CONNECT_SECRET || env.HSKRG_TTS_CONNECT_SECRET || '').trim()
}

type PlatformStatus = {
  month?: string
  used?: number
  cap?: number
  baseCap?: number
  ceiling?: number
  pending?: { need: number; projected: number; asks: number; at: string } | null
  line?: string
  error?: string
}

/** Pure: the platform's answer as the desk's StaffVoiceCap. */
export function toStaffVoiceCap(body: PlatformStatus, canApprove: boolean): StaffVoiceCap | null {
  if (!body || typeof body.used !== 'number' || typeof body.cap !== 'number') return null
  return {
    month: String(body.month || ''),
    used: body.used,
    cap: body.cap,
    baseCap: Number(body.baseCap) || body.cap,
    ceiling: Number(body.ceiling) || body.cap * 2,
    pending: body.pending ?? null,
    line: String(body.line || ''),
    canApprove,
  }
}

/** RCG Staff is owners only, so every signed-in viewer sees Approve (the platform checks it is Rob). */
export async function readRcgVoiceCap(env: Env, fetchImpl: typeof fetch = fetch): Promise<StaffVoiceCap | null> {
  const secret = ttsSecret(env)
  if (!secret) return null
  const q = new URLSearchParams({ product: RCG_TTS_PRODUCT, workspace: RCG_TTS_WORKSPACE })
  const res = await fetchImpl(`${platformOrigin(env)}/api/staff/social/tts/cap?${q}`, {
    headers: { Authorization: `Bearer ${secret}` },
    signal: AbortSignal.timeout(5_000),
  }).catch(() => null)
  if (!res || !res.ok) return null
  return toStaffVoiceCap((await res.json().catch(() => ({}))) as PlatformStatus, true)
}

export async function approveRcgVoiceOverage(
  env: Env,
  input: { approvedBy: string; chars?: number },
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: true; voiceCap: StaffVoiceCap | null; line: string } | { ok: false; status: number; error: string }> {
  const secret = ttsSecret(env)
  if (!secret) return { ok: false, status: 503, error: 'HSKRG_TTS_SECRET is not set on this deploy.' }
  let res: Response
  try {
    res = await fetchImpl(`${platformOrigin(env)}/api/staff/social/tts/cap`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ product: RCG_TTS_PRODUCT, workspace: RCG_TTS_WORKSPACE, approvedBy: input.approvedBy, ...(input.chars ? { chars: input.chars } : {}) }),
      signal: AbortSignal.timeout(10_000),
    })
  } catch (err) {
    return { ok: false, status: 502, error: err instanceof Error ? err.message : 'unreachable' }
  }
  const body = (await res.json().catch(() => ({}))) as PlatformStatus
  if (!res.ok) return { ok: false, status: res.status, error: body.error || `Approve failed (${res.status}).` }
  return { ok: true, voiceCap: toStaffVoiceCap(body, true), line: String(body.line || '') }
}
