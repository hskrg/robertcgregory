/**
 * PLAT-831 / PLAT-914: auth for the read-only ops status routes (GET /api/ops/*).
 *
 * The caller sends its HSKRG board agent key: Authorization: Bearer <key>. This app keeps no copy of
 * that key and adds no new secret. It asks the board who the key is (GET <board>/api/orgs with the same
 * bearer) and lets the call in only when the board answers 200 for an agent key that is a board admin
 * (board.admin, PLAT-955 boardIdentity in hskrg-work src/lib/board/lock.ts). Today that is only Lead
 * Sniper's own key; Claude's and Grok's keys are not admins and get 401.
 *
 * Answers are cached briefly by a sha256 of the key (never the key itself). A board that cannot be
 * reached is a 503, not a 401. Same contract as auraflux lib/ops/board_admin_key.js and onpavilion frontend/lib/ops/board-admin-key.ts.
 * PLAT-876: copied unchanged from platform frontend/lib/ops/board-admin-key.ts for RCG's first ops route.
 */
import { createHash } from 'node:crypto'

const OK_TTL_MS = 5 * 60 * 1000
const DENY_TTL_MS = 60 * 1000
const BOARD_TIMEOUT_MS = 5000
const MAX_CACHE = 200

export type BoardKeyCheck = { ok: true; who: { email: string; name: string } } | { ok: false; status: 401 | 503 }

type FetchLike = (url: string, init: { headers: Record<string, string>; signal?: AbortSignal }) => Promise<{
  ok: boolean
  status: number
  json(): Promise<unknown>
}>

const cache = new Map<string, { until: number; result: BoardKeyCheck }>()

export function boardBaseUrl(env: Record<string, string | undefined> = process.env): string {
  return (env.HSKRG_WORK_BASE_URL || env.HSKRG_WORK_URL || 'https://hskrg-work.vercel.app').trim().replace(/\/+$/, '')
}

export function bearerOf(authorization: string | null | undefined): string {
  const auth = String(authorization || '')
  return auth.startsWith('Bearer ') ? auth.slice(7).trim() : ''
}

export async function checkBoardAdminKey(
  key: string,
  opts: { fetchImpl?: FetchLike; baseUrl?: string; now?: number } = {},
): Promise<BoardKeyCheck> {
  if (!key) return { ok: false, status: 401 }
  const fetchImpl = opts.fetchImpl ?? (fetch as unknown as FetchLike)
  const now = opts.now ?? Date.now()
  const h = createHash('sha256').update(key).digest('hex')
  const hit = cache.get(h)
  if (hit && hit.until > now) return hit.result

  let result: BoardKeyCheck
  try {
    const res = await fetchImpl(`${opts.baseUrl ?? boardBaseUrl()}/api/orgs`, {
      headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
      signal: AbortSignal.timeout(BOARD_TIMEOUT_MS),
    })
    if (res.status === 401 || res.status === 403) {
      result = { ok: false, status: 401 }
    } else if (!res.ok) {
      return { ok: false, status: 503 }
    } else {
      const data = (await res.json().catch(() => null)) as {
        agent?: unknown
        user?: { email?: string; name?: string }
        board?: { admin?: boolean }
      } | null
      const admin = data?.board?.admin === true && !!data?.agent
      result = admin
        ? { ok: true, who: { email: String(data?.user?.email || ''), name: String(data?.user?.name || '') } }
        : { ok: false, status: 401 }
    }
  } catch {
    return { ok: false, status: 503 }
  }

  if (cache.size >= MAX_CACHE) cache.clear()
  cache.set(h, { until: now + (result.ok ? OK_TTL_MS : DENY_TTL_MS), result })
  return result
}

export function clearBoardAdminKeyCache(): void {
  cache.clear()
}
