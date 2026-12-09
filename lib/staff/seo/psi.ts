/**
 * PageSpeed for the RCG SEO desk (PLAT-862). Uses the desk's Google token, or PAGESPEED_API_KEY
 * when set. Never calls Google without one of them. Keeps the last scores when a call fails, and
 * waits until tomorrow (UTC) after a daily quota error. Throws only for the SEO kill switch (PLAT-1067) and the
 * run's first-error stop (PLAT-1068, a 401/403/429 through the run's guard).
 */
export type PsiSample = { sampledAt: string; url: string; strategy: string; performanceScore: number | null; lcpMs: number | null; cls: number | null; inpMs: number | null; error?: string }
export type PsiState = { lastPsi: Record<string, any> | null; quotaBlockedUntil: string | null }

export const PSI_AUTH_MISSING = 'PageSpeed uses the SEO Google connection (same sign-in as Search Console). Connect Google on this desk, then sample again.'
export const PSI_AUTH_MISSING_BR = 'PageSpeed is not sampled on this desk yet. Search Console comes through Business Rocket, which does not run PageSpeed for me; a sample needs PAGESPEED_API_KEY on this deploy.'
export const PSI_QUOTA = 'PageSpeed daily quota is used up for the SEO Google project. Samples pause until tomorrow UTC.'

import { assertSeoProductionEnabled } from '@hskrg/seo'

type Env = Record<string, string | undefined>
const isQuota = (m: string) => /quota|Queries per day|rate.?limit/i.test(m)

export async function samplePageSpeed(input: { url: string; state: PsiState; accessToken: string | null; authMissing?: string; env?: Env; fetchImpl?: typeof fetch; now?: Date }): Promise<PsiState & { skippedCall: boolean }> {
  // PLAT-1067 backstop: a PageSpeed call is SEO production. The one throw here (before anything is read or sent).
  assertSeoProductionEnabled('PageSpeed sample', input.env || process.env)
  const now = input.now || new Date()
  const prev = input.state.lastPsi
  const key = (input.env || process.env).PAGESPEED_API_KEY?.trim() || ''
  const failed = (error: string, quotaBlockedUntil: string | null, keepTime = false): PsiState => ({
    lastPsi: {
      url: prev?.url || input.url, strategy: 'mobile', sampledAt: keepTime && prev?.sampledAt ? prev.sampledAt : now.toISOString(),
      performanceScore: prev?.performanceScore ?? null, lcpMs: prev?.lcpMs ?? null, cls: prev?.cls ?? null, inpMs: prev?.inpMs ?? null, error,
    },
    quotaBlockedUntil,
  })
  if (!input.accessToken && !key) return { ...failed(input.authMissing || PSI_AUTH_MISSING, null), skippedCall: true }
  const blocked = input.state.quotaBlockedUntil
  if (blocked && now.getTime() < Date.parse(blocked)) return { ...failed(PSI_QUOTA, blocked, true), skippedCall: true }
  const u = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed')
  u.searchParams.set('url', input.url)
  u.searchParams.set('strategy', 'mobile')
  u.searchParams.set('category', 'performance')
  if (!input.accessToken) u.searchParams.set('key', key)
  try {
    const res = await (input.fetchImpl || fetch)(u.toString(), { headers: input.accessToken ? { Authorization: `Bearer ${input.accessToken}` } : undefined, signal: AbortSignal.timeout(60_000) })
    const json = (await res.json().catch(() => ({}))) as Record<string, any>
    if (!res.ok) {
      const raw = String(json?.error?.message || `PageSpeed answered ${res.status}`)
      if (isQuota(raw)) return { ...failed(PSI_QUOTA, new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)).toISOString()), skippedCall: false }
      return { ...failed(raw, null), skippedCall: false }
    }
    const audits = json.lighthouseResult?.audits || {}
    const score = json.lighthouseResult?.categories?.performance?.score
    return {
      lastPsi: {
        sampledAt: now.toISOString(), url: input.url, strategy: 'mobile',
        performanceScore: score != null ? Math.round(score * 100) : null,
        lcpMs: audits['largest-contentful-paint']?.numericValue ?? null,
        cls: audits['cumulative-layout-shift']?.numericValue ?? null,
        inpMs: audits['interaction-to-next-paint']?.numericValue ?? null,
      },
      quotaBlockedUntil: null,
      skippedCall: false,
    }
  } catch (err) {
    // PLAT-1068: the run's first-error stop is not a failed sample; the caller saves nothing.
    if (err && typeof err === 'object' && (err as { code?: unknown }).code === 'seo_vendor_stop') throw err
    return { ...failed(err instanceof Error ? err.message : String(err), null), skippedCall: false }
  }
}
