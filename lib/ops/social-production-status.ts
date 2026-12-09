/**
 * PLAT-876 (Rob 12/7, decision A): read-only state of the social kill switch (SOCIAL_PRODUCTION_ENABLED).
 * GET /api/ops/social-production answers { socialProduction: 'on' | 'off' } and nothing else: no value,
 * no other setting, no secret. Same fail-closed read as every gate (isSocialProductionEnabled from
 * @hskrg/social): anything but "true" is off. Auth: Bearer <board admin agent key> (lib/ops/board-admin-key).
 */
import { isSocialProductionEnabled } from '@hskrg/social'
import { bearerOf, checkBoardAdminKey } from '@/lib/ops/board-admin-key'

export type SocialProductionStatusDeps = {
  checkKey?: typeof checkBoardAdminKey
  env?: Record<string, string | undefined>
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } })

export async function handleSocialProductionStatus(req: Request, deps: SocialProductionStatusDeps = {}): Promise<Response> {
  const auth = await (deps.checkKey ?? checkBoardAdminKey)(bearerOf(req.headers.get('authorization')))
  if (!auth.ok) return json({ error: auth.status === 503 ? 'Board auth check unavailable' : 'Unauthorized' }, auth.status)
  return json({ socialProduction: isSocialProductionEnabled(deps.env ?? process.env) ? 'on' : 'off' })
}
