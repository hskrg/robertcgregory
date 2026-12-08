/**
 * PLAT-876: GET /api/ops/social-production reports only the kill switch state, behind the board admin key.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { checkBoardAdminKey, clearBoardAdminKeyCache } from './board-admin-key'
import { handleSocialProductionStatus } from './social-production-status'

const ADMIN = async () => ({ ok: true as const, who: { email: 'lead-sniper@hskrg.internal', name: 'Lead Sniper' } })
const DENY = async () => ({ ok: false as const, status: 401 as const })
const DOWN = async () => ({ ok: false as const, status: 503 as const })
const req = (auth = 'Bearer LSKEY777') => new Request('http://x/api/ops/social-production', { headers: auth ? { authorization: auth } : {} })

test('refused without the board admin key: no bearer, a non-admin key, board down', async () => {
  const env = { SOCIAL_PRODUCTION_ENABLED: 'true' }
  const none = await handleSocialProductionStatus(req(''), { env })
  assert.equal(none.status, 401)
  assert.equal('socialProduction' in (await none.json()), false)
  const deny = await handleSocialProductionStatus(req(), { env, checkKey: DENY })
  assert.equal(deny.status, 401)
  assert.equal('socialProduction' in (await deny.json()), false)
  assert.equal((await handleSocialProductionStatus(req(), { env, checkKey: DOWN })).status, 503)
})

test('a Claude/Grok agent key (board answers 200 but board.admin is not true) is refused', async () => {
  clearBoardAdminKeyCache()
  const fetchImpl = async () => ({ ok: true, status: 200, json: async () => ({ agent: { id: 'claude' }, user: { email: 'c@x' }, board: { admin: false } }) })
  const checkKey: typeof checkBoardAdminKey = (key) => checkBoardAdminKey(key, { fetchImpl, baseUrl: 'http://board' })
  const res = await handleSocialProductionStatus(req('Bearer NOTADMIN1'), { env: { SOCIAL_PRODUCTION_ENABLED: 'true' }, checkKey })
  assert.equal(res.status, 401)
  clearBoardAdminKeyCache()
})

test('admin key: the body is exactly { socialProduction: "on" | "off" }, fail closed', async () => {
  const cases: Array<[Record<string, string | undefined>, 'on' | 'off']> = [
    [{ SOCIAL_PRODUCTION_ENABLED: 'true' }, 'on'],
    [{ SOCIAL_PRODUCTION_ENABLED: ' TRUE ' }, 'on'],
    [{ SOCIAL_PRODUCTION_ENABLED: 'false' }, 'off'],
    [{ SOCIAL_PRODUCTION_ENABLED: '1' }, 'off'],
    [{ SOCIAL_PRODUCTION_ENABLED: '' }, 'off'],
    [{}, 'off'],
  ]
  for (const [env, want] of cases) {
    const res = await handleSocialProductionStatus(req(), { env: { ...env, OTHER_SECRET: 'sk-live-SHOULDNOTLEAK' }, checkKey: ADMIN })
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('cache-control'), 'no-store')
    const text = await res.text()
    assert.deepEqual(JSON.parse(text), { socialProduction: want })
    assert.equal(/SHOULDNOTLEAK|SOCIAL_PRODUCTION_ENABLED/.test(text), false)
  }
})

test('the route is GET only and delegates to the handler (no write path)', () => {
  const src = readFileSync(join(process.cwd(), 'app/api/ops/social-production/route.ts'), 'utf8')
  assert.match(src, /export async function GET/)
  assert.doesNotMatch(src, /export async function (POST|PUT|PATCH|DELETE)/)
  assert.match(src, /handleSocialProductionStatus\(req\)/)
})
