/**
 * Adapters for the shared desk packages (PLAT-577 R1/R2). Reads go to the RCG desk API, which
 * answers 503 "Connecting soon" without a database and real RCG rows (read-only) with one.
 * Writes are not offered yet: only the required methods exist, and they reject with the server's
 * message. Each desk's writes arrive with its move step. No method returns sample rows.
 */
import type { SocialStaffApi } from '@hskrg/social-staff'
import type { BrandKitStaffApi } from '@hskrg/brand-kit/staff'
import type { BrandKit } from '@hskrg/brand-kit'
import { ConnectingSoonError } from './connecting'

const reject = (deskLabel: string) => () => Promise.reject(new ConnectingSoonError(deskLabel))

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>

async function getJson<T>(fetcher: Fetcher, path: string): Promise<T> {
  const res = await fetcher(path, { cache: 'no-store', credentials: 'same-origin' })
  const body = (await res.json().catch(() => ({}))) as T & { error?: string }
  if (!res.ok) throw new Error(body.error || `Request failed (${res.status})`)
  return body
}

/** Writes post to the desk API, which says read-only (or Connecting soon) until the move step. */
async function postFail(fetcher: Fetcher, path: string): Promise<never> {
  const res = await fetcher(path, { method: 'POST', credentials: 'same-origin' })
  const body = (await res.json().catch(() => ({}))) as { error?: string }
  throw new Error(body.error || `Request failed (${res.status})`)
}

export function rcgSocialApi(fetcher: Fetcher = (i, init) => fetch(i, init)): SocialStaffApi {
  return {
    load: () => getJson(fetcher, '/api/staff/social'),
    saveDraft: () => postFail(fetcher, '/api/staff/social/draft'),
    approve: () => postFail(fetcher, '/api/staff/social/approve'),
  }
}

export function rcgBrandKitApi(fetcher: Fetcher = (i, init) => fetch(i, init)): BrandKitStaffApi {
  return {
    list: async () => (await getJson<{ kits: BrandKit[] }>(fetcher, '/api/staff/brand')).kits,
    step: () => postFail(fetcher, '/api/staff/brand/step'),
  }
}

/** R1 names, kept for callers: rejecting adapters with no network at all. */
export function disconnectedSocialApi(): SocialStaffApi {
  const no = reject('Social')
  return { load: no, saveDraft: no, approve: no }
}

export function disconnectedBrandKitApi(): BrandKitStaffApi {
  const no = reject('Brand kit')
  return { list: no, step: no }
}
