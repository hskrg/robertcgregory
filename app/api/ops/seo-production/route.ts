/**
 * GET /api/ops/seo-production  (PLAT-1067, read-only)
 * { seoProduction: 'on' | 'off', siteWrites: 'paused' | 'live' }. Bearer <board admin agent key>.
 * See lib/ops/seo-production-status.ts.
 */
import { handleSeoProductionStatus } from '@/lib/ops/seo-production-status'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(req: Request) {
  return handleSeoProductionStatus(req)
}
