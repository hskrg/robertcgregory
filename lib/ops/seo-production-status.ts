/**
 * PLAT-1067: read-only state of the SEO kill switch (SEO_PRODUCTION_ENABLED) and the site-write pause
 * (SEO_SITE_WRITES_PAUSED) on RCG. Same shape and auth as the platform's /api/ops/seo-production and RCG's
 * /api/ops/social-production. GET /api/ops/seo-production answers { seoProduction: 'on' | 'off', siteWrites:
 * 'paused' | 'live' } and nothing else: no value, no other setting, no secret. Same reads as every gate in
 * @hskrg/seo: seoProduction is 'on' only for exactly "true"; siteWrites is 'live' only for exactly "false",
 * so unset reads 'paused'. Auth: Bearer <board admin agent key> (lib/ops/board-admin-key).
 */
import { isSeoProductionEnabled, isSeoSiteWritesPaused } from '@hskrg/seo'
import { bearerOf, checkBoardAdminKey } from '@/lib/ops/board-admin-key'

export type SeoProductionStatusDeps = {
  checkKey?: typeof checkBoardAdminKey
  env?: Record<string, string | undefined>
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export async function handleSeoProductionStatus(req: Request, deps: SeoProductionStatusDeps = {}): Promise<Response> {
  const auth = await (deps.checkKey ?? checkBoardAdminKey)(bearerOf(req.headers.get('authorization')))
  if (!auth.ok) return json({ error: auth.status === 503 ? 'Board auth check unavailable' : 'Unauthorized' }, auth.status)
  const env = deps.env ?? process.env
  return json({ seoProduction: isSeoProductionEnabled(env) ? 'on' : 'off', siteWrites: isSeoSiteWritesPaused(env) ? 'paused' : 'live' })
}
