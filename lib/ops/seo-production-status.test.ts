/**
 * PLAT-1067: GET /api/ops/seo-production reports only the SEO kill switch and the site-write pause, as two
 * words, behind the board admin key. Same pattern as social-production-status.test.ts.
 *
 * The module under test is loaded with a guarded dynamic import, and the route file is checked for existence
 * before it is read, so on main every test fails on an assertion that names what is missing.
 */
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

type KeyCheck = { ok: true; who: { email: string; name: string } } | { ok: false; status: 401 | 503 }
type CheckKey = (key: string) => Promise<KeyCheck>
type StatusModule = {
  handleSeoProductionStatus: (req: Request, deps?: { checkKey?: CheckKey; env?: Record<string, string | undefined> }) => Promise<Response>
}

const STATUS_FILE = 'lib/ops/seo-production-status.ts'
const ROUTE_FILE = 'app/api/ops/seo-production/route.ts'

async function loadStatus(): Promise<StatusModule> {
  let mod: StatusModule | null = null
  try {
    mod = (await import('./seo-production-status')) as unknown as StatusModule
  } catch {
    mod = null
  }
  assert.ok(mod && typeof mod.handleSeoProductionStatus === 'function', `${STATUS_FILE} is missing: GET /api/ops/seo-production has no handler`)
  return mod
}

const ADMIN: CheckKey = async () => ({ ok: true, who: { email: 'lead-sniper@hskrg.internal', name: 'Lead Sniper' } })
const DENY: CheckKey = async () => ({ ok: false, status: 401 })
const DOWN: CheckKey = async () => ({ ok: false, status: 503 })
const req = (auth = 'Bearer LSKEY777') => new Request('http://x/api/ops/seo-production', { headers: auth ? { authorization: auth } : {} })
const ON = { SEO_PRODUCTION_ENABLED: 'true', SEO_SITE_WRITES_PAUSED: 'false' }

test('refused without the board admin key: no bearer, a non-admin key, board down', async () => {
  const { handleSeoProductionStatus } = await loadStatus()
  const none = await handleSeoProductionStatus(req(''), { env: ON })
  assert.equal(none.status, 401)
  assert.equal('seoProduction' in (await none.json()), false)
  const deny = await handleSeoProductionStatus(req(), { env: ON, checkKey: DENY })
  assert.equal(deny.status, 401)
  const body = await deny.json()
  assert.equal('seoProduction' in body || 'siteWrites' in body, false)
  assert.equal((await handleSeoProductionStatus(req(), { env: ON, checkKey: DOWN })).status, 503)
})

test('a Claude/Grok agent key (board answers 200 but board.admin is not true) is refused', async () => {
  const { handleSeoProductionStatus } = await loadStatus()
  const { checkBoardAdminKey, clearBoardAdminKeyCache } = await import('./board-admin-key')
  clearBoardAdminKeyCache()
  const fetchImpl = async () => ({ ok: true, status: 200, json: async () => ({ agent: { id: 'claude' }, user: { email: 'c@x' }, board: { admin: false } }) })
  const checkKey: CheckKey = (key) => checkBoardAdminKey(key, { fetchImpl: fetchImpl as never, baseUrl: 'http://board' }) as Promise<KeyCheck>
  assert.equal((await handleSeoProductionStatus(req('Bearer NOTADMIN1'), { env: ON, checkKey })).status, 401)
  clearBoardAdminKeyCache()
})

test('admin key: exactly { seoProduction, siteWrites }, both words, fail closed and fail safe, nothing else leaks', async () => {
  const { handleSeoProductionStatus } = await loadStatus()
  const cases: Array<[Record<string, string>, 'on' | 'off', 'paused' | 'live']> = [
    [{ SEO_PRODUCTION_ENABLED: 'true', SEO_SITE_WRITES_PAUSED: 'false' }, 'on', 'live'],
    [{ SEO_PRODUCTION_ENABLED: 'true' }, 'on', 'paused'],
    [{ SEO_PRODUCTION_ENABLED: 'true', SEO_SITE_WRITES_PAUSED: 'true' }, 'on', 'paused'],
    [{ SEO_PRODUCTION_ENABLED: 'true', SEO_SITE_WRITES_PAUSED: 'FALSE' }, 'on', 'paused'],
    [{ SEO_PRODUCTION_ENABLED: 'TRUE', SEO_SITE_WRITES_PAUSED: 'false' }, 'off', 'live'],
    [{ SEO_PRODUCTION_ENABLED: ' true' }, 'off', 'paused'],
    [{}, 'off', 'paused'],
  ]
  for (const [env, prod, writes] of cases) {
    const res = await handleSeoProductionStatus(req(), { env: { ...env, OTHER_SECRET: 'sk-live-SHOULDNOTLEAK' }, checkKey: ADMIN })
    assert.equal(res.status, 200)
    assert.equal(res.headers.get('cache-control'), 'no-store')
    const text = await res.text()
    assert.deepEqual(JSON.parse(text), { seoProduction: prod, siteWrites: writes }, JSON.stringify(env))
    assert.equal(/SHOULDNOTLEAK|SEO_PRODUCTION_ENABLED|SEO_SITE_WRITES_PAUSED/.test(text), false)
  }
})

test('the route is GET only and delegates to the handler (no write path)', () => {
  const path = join(process.cwd(), ROUTE_FILE)
  assert.ok(existsSync(path), `${ROUTE_FILE} is missing: GET /api/ops/seo-production is not routed`)
  const src = readFileSync(path, 'utf8')
  assert.match(src, /export async function GET/)
  assert.doesNotMatch(src, /export async function (POST|PUT|PATCH|DELETE)/)
  assert.match(src, /handleSeoProductionStatus\(req\)/)
})
