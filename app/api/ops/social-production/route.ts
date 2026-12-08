/**
 * GET /api/ops/social-production  (PLAT-876, read-only)
 * The social kill switch state only: { socialProduction: 'on' | 'off' }. Bearer <board admin agent key>.
 * See lib/ops/social-production-status.ts.
 */
import { handleSocialProductionStatus } from '@/lib/ops/social-production-status'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function GET(req: Request) {
  return handleSocialProductionStatus(req)
}
