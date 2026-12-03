/**
 * PLAT-774 (Rob 12/3: "need RCG on that new social generation list like other brands?"): RCG Staff
 * "Fill the rest of my month", like Business Rocket's Fill rest of month (#86).
 *
 * The month fill runs on hskrg.com (POST /api/staff/social/rcg-month-fill), where the RCG Buffer
 * key, the media store and the shared render queue live: every open slot through the date in my
 * first-person voice, gallery stills first, Shorts and long video on the render queue (narrated in
 * my voice), RCG's Approve checks, approved only on a pass. This proxies it with the fleet bearer
 * (HSKRG_TTS_SECRET, the same secret RCG sends to the platform voice endpoint). Owners only.
 */
type Env = Record<string, string | undefined>

export type RcgFillMonthRow = { network: string; format: string; scheduledAt: string; outcome: string; reason?: string }
export type RcgFillMonthResult = { through: string; line: string; rows: RcgFillMonthRow[] }

export class RcgFillMonthError extends Error {
  constructor(message: string, readonly status: number) {
    super(message)
  }
}

export function rcgFillMonthSecret(env: Env): string {
  return (env.HSKRG_TTS_SECRET || env.HSKRG_GBP_CONNECT_SECRET || env.HSKRG_TTS_CONNECT_SECRET || '').trim()
}

export async function rcgFillMonth(
  env: Env,
  email: string,
  body: { through?: string; mode?: string; ugcPercent?: number; dryRun?: boolean },
  fetchImpl: typeof fetch = fetch,
): Promise<RcgFillMonthResult> {
  const secret = rcgFillMonthSecret(env)
  if (!secret) throw new RcgFillMonthError('The month fill runs on hskrg.com and needs HSKRG_TTS_SECRET on this deploy.', 503)
  const through = String(body.through || '').trim()
  if (through && !/^\d{4}-\d{2}-\d{2}$/.test(through)) throw new RcgFillMonthError('Pick the last day as YYYY-MM-DD.', 400)
  const origin = (env.HSKRG_PLATFORM_ORIGIN || 'https://platform.hskrg.com').trim().replace(/\/$/, '')
  const res = await fetchImpl(`${origin}/api/staff/social/rcg-month-fill`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...(through ? { through } : {}),
      source: body.mode || 'mix',
      ...(body.ugcPercent != null ? { ugcPercent: Number(body.ugcPercent) } : {}),
      ...(body.dryRun ? { dryRun: true } : {}),
      actor: email,
    }),
    signal: AbortSignal.timeout(295_000),
  })
  const out = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; through?: string; line?: string; rows?: RcgFillMonthRow[] }
  if (!res.ok || !out.ok) throw new RcgFillMonthError(out.error || `The month fill on hskrg.com failed (${res.status}).`, res.status >= 400 && res.status < 600 ? res.status : 502)
  return { through: String(out.through || through), line: String(out.line || ''), rows: Array.isArray(out.rows) ? out.rows : [] }
}
