/**
 * Adapters for the shared desk packages while RCG Staff has no data (PLAT-577 R1). Every read and
 * write rejects with the "Connecting soon" message, so each package shows its own error state.
 * No method returns sample or placeholder rows. R2 replaces these with the real RCG adapters.
 */
import type { SocialStaffApi } from '@hskrg/social-staff'
import type { BrandKitStaffApi } from '@hskrg/brand-kit/staff'
import { ConnectingSoonError } from './connecting'

const reject = (deskLabel: string) => () => Promise.reject(new ConnectingSoonError(deskLabel))

/**
 * Only the required methods. Optional ones (publish now, gallery, AI write, accounts, approve...)
 * are left out, so the package hides those controls instead of offering buttons that cannot work.
 */
export function disconnectedSocialApi(): SocialStaffApi {
  const no = reject('Social')
  return { load: no, saveDraft: no, approve: no }
}

export function disconnectedBrandKitApi(): BrandKitStaffApi {
  const no = reject('Brand kit')
  return { list: no, step: no }
}

/** fetch stand-in for endpoint-based packages, in case a page is rendered without the stub routes. */
export async function disconnectedFetch(deskLabel: string): Promise<Response> {
  return new Response(JSON.stringify({ error: new ConnectingSoonError(deskLabel).message }), {
    status: 503,
    headers: { 'content-type': 'application/json' },
  })
}
