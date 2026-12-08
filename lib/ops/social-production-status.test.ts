/**
 * PLAT-876: GET /api/ops/social-production reports only the kill switch state, behind the board admin key.
 *
 * The modules under test are loaded with a guarded dynamic import, and the route file is checked for
 * existence before it is read, so without the route (main before this change) every test fails on an
 * assertion that names what is missing, instead of the whole file dying on load.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

type KeyCheck = { ok: true; who: { email: string; name: string } } | { ok: false; status: 401 | 503 }
type CheckKey = (key: string) => Promise<KeyCheck>
type StatusModule = {
  handleSocialProductionStatus: (req: Request, deps?: { checkKey?: CheckKey; env?: Record<string, string | undefined> }) => Promise<Response>
}
type BoardKeyModule = {
  checkBoardAdminKey: (key: string, opts?: { fetchImpl?: unknown; baseUrl?: string }) => Promise<KeyCheck>
  clearBoardAdminKeyCache: () => void
}

const STATUS_FILE = 'lib/ops/social-production-status.ts'
const ROUTE_FILE = 'app/api/ops/social-production/route.ts'

async function loadStatus(): Promise<StatusModule> {
  let mod: StatusModule | null = null
  try {
    mod = (await import('./social-production-status')) as unknown as StatusModule
  } catch {
    mod = null
  }
  assert.ok(mod && typeof mod.handleSocialProductionStatus === 'function', `${STATUS_FILE} is missing: GET /api/ops/social-production has no handler`)
  return mod
}

async function loadBoardKey(): Promise<BoardKeyModule> {
  let mod: BoardKeyModule | null = null
  try {
    mod = (await import('./board-admin-key')) as unknown as BoardKeyModule
  } catch {
    mod = null
  }
  assert.ok(mod && typeof mod.checkBoardAdminKey === 'function', 'lib/ops/board-admin-key.ts is missing: no board admin key check')
  return mod
}

const ADMIN: CheckKey = async () => ({ ok: true, who: { email: 'lead-sniper@hskrg.internal', name: 'Lead Sniper' } })
const DENY: CheckKey = async () => ({ ok: false, status: 401 })
const DOWN: CheckKey = async () => ({ ok: false, status: 503 })
const req = (auth = 'Bearer LSKEY777') => new Request('http://x/api/ops/social-production', { headers: auth ? { authorization: auth } : {} })

test('refused without the board admin key: no bearer, a non-admin key, board down', async () => {
  const { handleSocialProductionStatus } = await loadStatus()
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
  const { handleSocialProductionStatus } = await loadStatus()
  const { checkBoardAdminKey, clearBoardAdminKeyCache } = await loadBoardKey()
  clearBoardAdminKeyCache()
  const fetchImpl = async () => ({ ok: true, status: 200, json: async () => ({ agent: { id: 'claude' }, user: { email: 'c@x' }, board: { admin: false } }) })
  const checkKey: CheckKey = (key) => checkBoardAdminKey(key, { fetchImpl, baseUrl: 'http://board' })
  const res = await handleSocialProductionStatus(req('Bearer NOTADMIN1'), { env: { SOCIAL_PRODUCTION_ENABLED: 'true' }, checkKey })
  assert.equal(res.status, 401)
  clearBoardAdminKeyCache()
})

test('admin key: the body is exactly { socialProduction: "on" | "off" }, fail closed', async () => {
  const { handleSocialProductionStatus } = await loadStatus()
  const cases: Array<[Record<string, string | undefined>, 'on' | 'off']> = [
    [{ SOCIAL_PRODUCTION_ENABLED: 'true' }, 'on'],
    [{ SOCIAL_PRODUCTION_ENABLED: 'false' }, 'off'],
    [{ SOCIAL_PRODUCTION_ENABLED: '1' }, 'off'],
    [{ SOCIAL_PRODUCTION_ENABLED: 'yes' }, 'off'],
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

test('admin key: the answer is the shared fail-closed gate (isSocialProductionEnabled from @hskrg/social), value for value', async () => {
  const { handleSocialProductionStatus } = await loadStatus()
  const { isSocialProductionEnabled } = (await import('@hskrg/social')) as { isSocialProductionEnabled: (env?: Record<string, string | undefined>) => boolean }
  assert.equal(typeof isSocialProductionEnabled, 'function', '@hskrg/social does not export isSocialProductionEnabled')
  for (const v of [undefined, '', 'true', 'TRUE', 'True', ' true', 'true ', ' TRUE ', 'false', 'on', '1', 'yes']) {
    const env = v === undefined ? {} : { SOCIAL_PRODUCTION_ENABLED: v }
    const res = await handleSocialProductionStatus(req(), { env, checkKey: ADMIN })
    const gate = isSocialProductionEnabled(env) ? 'on' : 'off'
    assert.deepEqual(await res.json(), { socialProduction: gate }, `SOCIAL_PRODUCTION_ENABLED=${JSON.stringify(v)}: the route must answer what the generation and publish gates decide`)
  }
})

test('the route is GET only and delegates to the handler (no write path)', () => {
  const path = join(process.cwd(), ROUTE_FILE)
  assert.ok(existsSync(path), `${ROUTE_FILE} is missing: GET /api/ops/social-production is not routed`)
  const src = readFileSync(path, 'utf8')
  assert.match(src, /export async function GET/)
  assert.doesNotMatch(src, /export async function (POST|PUT|PATCH|DELETE)/)
  assert.match(src, /handleSocialProductionStatus\(req\)/)
})
