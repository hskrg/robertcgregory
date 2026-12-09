/**
 * PLAT-649: IndexNow for robertcgregory.com, the @hskrg/seo helpers Pavilion and Business Rocket use
 * (lib/aeo/indexnow-publish.ts). The key comes only from INDEXNOW_KEY (32 hex). Unset: the key file
 * 404s and pings do nothing. Never throws, never logs the key.
 * PLAT-1067: a ping is an SEO site write. Unless SEO_PRODUCTION_ENABLED is exactly "true" and
 * SEO_SITE_WRITES_PAUSED is exactly "false", it is skipped quietly (one log line, nothing sent); the shared
 * pingIndexNow also refuses on its own (the backstop).
 */
import { INDEXNOW_KEY_ENV, pingIndexNow, resolveIndexNowKey, seoSiteWriteGate } from '@hskrg/seo'
import { SITE_ORIGIN } from './pages'

type Env = Record<string, string | undefined>
export const RCG_INDEXNOW_HOST = new URL(SITE_ORIGIN).host

export function indexNowKeyFromEnv(env: Env = process.env): string {
  return resolveIndexNowKey(env[INDEXNOW_KEY_ENV])
}

/** Same-site URLs only. */
export async function pingRcgIndexNow(urls: readonly string[], env: Env = process.env, ping: typeof pingIndexNow = pingIndexNow): Promise<boolean> {
  if (!seoSiteWriteGate('RCG IndexNow ping', { env })) return false
  const key = indexNowKeyFromEnv(env)
  const urlList = urls.filter((u) => {
    try {
      return new URL(u).host === RCG_INDEXNOW_HOST
    } catch {
      return false
    }
  })
  if (!key || !urlList.length) return false
  try {
    const r = await ping({ host: RCG_INDEXNOW_HOST, key, urlList })
    if (!r.ok) console.warn(`[indexnow] ping failed status=${r.status}`)
    return r.ok
  } catch {
    console.warn('[indexnow] ping failed')
    return false
  }
}
